
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function getServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) return null;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

// ترجمه فارسی به انگلیسی با OpenAI
async function translateToEnglish(text: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is missing.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      store: false,
      instructions:
        "You are a professional Persian-to-English translator. Translate the user's review into natural, fluent English. Preserve the original meaning, tone, and personal details. Do not add, remove, summarize, or explain anything. Return only the English translation.",
      input: text,
      max_output_tokens: 1200,
    }),
    signal: AbortSignal.timeout(20000),
  });

  if (!response.ok) {
    const errorText = await response.text();

    console.error(
      "OpenAI translation failed:",
      response.status,
      errorText.slice(0, 1000)
    );

    throw new Error("OpenAI translation request failed.");
  }

  const result = await response.json();

  const translatedText =
    typeof result.output_text === "string"
      ? result.output_text.trim()
      : Array.isArray(result.output)
        ? result.output
            .flatMap((item: any) =>
              Array.isArray(item.content)
                ? item.content
                    .filter((part: any) => part.type === "output_text")
                    .map((part: any) => part.text)
                : []
            )
            .join("\n")
            .trim()
        : "";

  if (!translatedText) {
    throw new Error("OpenAI returned an empty translation.");
  }

  return translatedText;
}

// دریافت نظرات عمومی
export async function GET() {
  const supabase = getPublicClient();

  if (!supabase) {
    return NextResponse.json(
      { error: "تنظیمات Supabase ناقص است." },
      { status: 500 }
    );
  }

  const { data, error } = await supabase
    .from("reviews")
    .select(
      "full_name, comment, comment_en, translation_status, level, avatar_url"
    );

  if (error) {
    console.error("Failed to fetch reviews:", error.message);

    return NextResponse.json(
      { error: "دریافت نظرات ناموفق بود." },
      { status: 500 }
    );
  }

  const storagePrefix =
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/review-images/`;

  const reviews = (data ?? []).map((review) => {
    let avatarUrl: string | null = null;

    if (review.avatar_url?.startsWith(storagePrefix)) {
      const path = review.avatar_url.slice(storagePrefix.length);

      if (
        path &&
        !path.includes("..") &&
        /^[A-Za-z0-9._-]+$/.test(path)
      ) {
        avatarUrl = `/api/review-image?path=${encodeURIComponent(path)}`;
      }
    }

    return {
      ...review,
      avatar_url: avatarUrl,
    };
  });

  return NextResponse.json(reviews, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

// ثبت نظر از طریق سرور
export async function POST(request: NextRequest) {
  const supabase = getServerClient();

  if (!supabase) {
    return NextResponse.json(
      { error: "تنظیمات امن Supabase روی سرور کامل نیست." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();

    const name = String(formData.get("name") ?? "").trim();
    const level = String(formData.get("level") ?? "").trim();
    const comment = String(formData.get("comment") ?? "").trim();
    const rawPhone = String(formData.get("phone") ?? "").trim();
    const image = formData.get("image");

    const phone = rawPhone.replace(/[۰-۹٠-٩]/g, (digit) => {
      const persian = "۰۱۲۳۴۵۶۷۸۹";
      const arabic = "٠١٢٣٤٥٦٧٨٩";
      const index = persian.indexOf(digit);

      return String(index !== -1 ? index : arabic.indexOf(digit));
    });

    if (
      name.length < 2 ||
      name.length > 100 ||
      comment.length < 2 ||
      comment.length > 3000 ||
      !["A1", "A2", "B1", "B2"].includes(level) ||
      !/^09\d{9}$/.test(phone)
    ) {
      return NextResponse.json(
        { error: "لطفاً نام، شماره، سطح زبان و متن نظر را بررسی کنید." },
        { status: 400 }
      );
    }

    if (
      image instanceof File &&
      image.size > 5 * 1024 * 1024
    ) {
      return NextResponse.json(
        { error: "حجم عکس نباید بیشتر از ۵ مگابایت باشد." },
        { status: 400 }
      );
    }

    if (
      image instanceof File &&
      image.size > 0 &&
      !["image/webp", "image/jpeg", "image/png"].includes(image.type)
    ) {
      return NextResponse.json(
        { error: "فرمت عکس باید WebP، JPG یا PNG باشد." },
        { status: 400 }
      );
    }

    // بررسی شماره تکراری
    const { data: existingReview, error: checkError } = await supabase
      .from("reviews")
      .select("phone")
      .eq("phone", phone)
      .limit(1);

    if (checkError) {
      console.error("Phone check failed:", checkError.message);

      return NextResponse.json(
        { error: "بررسی شماره تلفن ناموفق بود." },
        { status: 500 }
      );
    }

    if (existingReview && existingReview.length > 0) {
      return NextResponse.json(
        { error: "با این شماره قبلاً نظر ثبت شده است." },
        { status: 409 }
      );
    }

    let avatarUrl = "";
    let uploadedPath: string | null = null;

    // آپلود عکس از سمت سرور
    if (image instanceof File && image.size > 0) {
      const extension =
        image.type === "image/webp"
          ? "webp"
          : image.type === "image/png"
            ? "png"
            : "jpg";

      uploadedPath = `${Date.now()}-${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("review-images")
        .upload(uploadedPath, image, {
          contentType: image.type,
          cacheControl: "31536000",
          upsert: false,
        });

      if (uploadError) {
        console.error("Image upload failed:", uploadError.message);

        return NextResponse.json(
          { error: "آپلود عکس ناموفق بود." },
          { status: 502 }
        );
      }

      const { data } = supabase.storage
        .from("review-images")
        .getPublicUrl(uploadedPath);

      avatarUrl = data.publicUrl;
    }

    // ذخیره متن اصلی بدون تغییر
    const { error: insertError } = await supabase
      .from("reviews")
      .insert({
        full_name: name,
        level,
        comment,
        phone,
        avatar_url: avatarUrl,
      });

    if (insertError) {
      console.error("Review insert failed:", insertError.message);

      if (uploadedPath) {
        await supabase.storage
          .from("review-images")
          .remove([uploadedPath]);
      }

      return NextResponse.json(
        { error: "ذخیره نظر ناموفق بود." },
        { status: 500 }
      );
    }

    // ترجمه فقط برای نظرات فارسی
    if (/[\u0600-\u06FF]/.test(comment)) {
      try {
        const translatedComment = await translateToEnglish(comment);

        const { error: updateError } = await supabase
          .from("reviews")
          .update({
            comment_en: translatedComment,
            translation_status: "translated",
          })
          .eq("phone", phone);

        if (updateError) {
          console.error(
            "Translation database update failed:",
            updateError.message
          );
        }
      } catch (translationError) {
        console.error(
          "Review translation failed:",
          translationError
        );

        const { error: statusError } = await supabase
          .from("reviews")
          .update({
            translation_status: "failed",
          })
          .eq("phone", phone);

        if (statusError) {
          console.error(
            "Translation status update failed:",
            statusError.message
          );
        }
      }
    } else {
      // متن انگلیسی از قبل نیازی به ترجمه ندارد
      const { error: statusError } = await supabase
        .from("reviews")
        .update({
          translation_status: "not_required",
        })
        .eq("phone", phone);

      if (statusError) {
        console.error(
          "Translation status update failed:",
          statusError.message
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Review submission failed:", error);

    return NextResponse.json(
      { error: "خطایی هنگام ثبت نظر رخ داد." },
      { status: 500 }
    );
  }
}
