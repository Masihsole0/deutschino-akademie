
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Review = {
  full_name: string;
  comment: string;
  comment_en?: string | null;
  level: string;
  avatar_url: string | null;
};

// فشرده‌سازی عکس قبل از ارسال
async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);

  try {
    const maxSize = 512;
    const scale = Math.min(
      1,
      maxSize / Math.max(bitmap.width, bitmap.height)
    );

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Image processing failed");
    }

    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result && result.type === "image/webp") {
            resolve(result);
          } else {
            reject(new Error("WebP conversion failed"));
          }
        },
        "image/webp",
        0.75
      );
    });

    const name = file.name.replace(/\.[^.]+$/, "") || "avatar";

    return new File([blob], `${name}.webp`, {
      type: "image/webp",
    });
  } finally {
    bitmap.close();
  }
}

// تبدیل اعداد فارسی و عربی به انگلیسی
function normalizePhone(value: string): string {
  return value.trim().replace(/[۰-۹٠-٩]/g, (digit) => {
    const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
    const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
    const persianIndex = persianDigits.indexOf(digit);

    return String(
      persianIndex !== -1
        ? persianIndex
        : arabicDigits.indexOf(digit)
    );
  });
}

export default function Reviews() {
  const pathname = usePathname();

  const isEnglish =
    pathname === "/en" || pathname.startsWith("/en/");

  // انتخاب خودکار متن فارسی یا انگلیسی
  const tr = (fa: string, en: string) =>
    isEnglish ? en : fa;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedImageName, setSelectedImageName] = useState("");

  const [active, setActive] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [expandedReview, setExpandedReview] = useState<number | null>(null);
  const [longReviews, setLongReviews] = useState<number[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const [text, setText] = useState("");
  const [phone, setPhone] = useState("");

  const commentRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const randomTriggerRef = useRef<HTMLHeadingElement | null>(null);
  const activeIndexRef = useRef(0);
  const hasRandomizedRef = useRef(false);

  // اطلاعات مربوط به حرکت ماوس یا انگشت
  const swipeRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
  } | null>(null);

  // دریافت نظرات از API سایت
  useEffect(() => {
    let isMounted = true;

    const getReviews = async () => {
      try {
        const response = await fetch("/api/reviews", {
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });

        if (!response.ok) {
          throw new Error(`Reviews request failed: ${response.status}`);
        }

        const data: Review[] = await response.json();

        if (!isMounted) return;

        const loadedReviews = Array.isArray(data) ? data : [];

        setReviews(loadedReviews);

        if (
          loadedReviews.length === 0 ||
          activeIndexRef.current >= loadedReviews.length
        ) {
          activeIndexRef.current = 0;
          setActive(0);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Reviews loading error:", error);
        }
      } finally {
        if (isMounted) {
          setIsLoadingReviews(false);
        }
      }
    };

    void getReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  // تشخیص نظرات طولانی برای نمایش ادامه مطلب
  useEffect(() => {
    const checkLongReviews = () => {
      const long: number[] = [];

      commentRefs.current.forEach((element, index) => {
        if (element && element.scrollHeight > element.clientHeight) {
          long.push(index);
        }
      });

      setLongReviews(long);
    };

    const frame = requestAnimationFrame(checkLongReviews);

    window.addEventListener("resize", checkLongReviews);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", checkLongReviews);
    };
  }, [reviews, active, expandedReview, isEnglish]);

  // انتخاب تصادفی نظر هنگام ورود دوباره به بخش نظرات
  useEffect(() => {
    const trigger = randomTriggerRef.current;

    if (!trigger || reviews.length < 2) {
      return;
    }

    let wasVisible = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry) return;

        if (entry.isIntersecting && !wasVisible) {
          const currentIndex =
            activeIndexRef.current % reviews.length;

          let nextIndex: number;

          if (!hasRandomizedRef.current) {
            nextIndex = Math.floor(Math.random() * reviews.length);
          } else {
            const randomIndex = Math.floor(
              Math.random() * (reviews.length - 1)
            );

            nextIndex =
              randomIndex >= currentIndex
                ? randomIndex + 1
                : randomIndex;
          }

          hasRandomizedRef.current = true;
          activeIndexRef.current = nextIndex;
          setActive(nextIndex);
          setExpandedReview(null);
        }

        wasVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );

    observer.observe(trigger);

    return () => observer.disconnect();
  }, [reviews.length]);

  // نظر بعدی
  const nextReview = () => {
    if (reviews.length <= 1) return;

    const nextIndex = (activeIndexRef.current + 1) % reviews.length;

    activeIndexRef.current = nextIndex;
    setActive(nextIndex);
    setExpandedReview(null);
  };

  // نظر قبلی
  const prevReview = () => {
    if (reviews.length <= 1) return;

    const previousIndex =
      activeIndexRef.current === 0
        ? reviews.length - 1
        : activeIndexRef.current - 1;

    activeIndexRef.current = previousIndex;
    setActive(previousIndex);
    setExpandedReview(null);
  };

  // شروع حرکت انگشت یا ماوس
  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (reviews.length <= 1) return;

    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    const target = event.target as HTMLElement;

    if (
      target.closest(
        "button, input, textarea, select, a, label"
      )
    ) {
      return;
    }

    swipeRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // پایان حرکت و تشخیص جهت کشیدن
  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const swipe = swipeRef.current;

    if (!swipe || swipe.pointerId !== event.pointerId) {
      return;
    }

    swipeRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const deltaX = event.clientX - swipe.startX;
    const deltaY = event.clientY - swipe.startY;

    if (
      Math.abs(deltaX) < 55 ||
      Math.abs(deltaX) <= Math.abs(deltaY) * 1.2
    ) {
      return;
    }

    if (deltaX < 0) {
      nextReview();
    } else {
      prevReview();
    }
  };

  // لغو حرکت
  const handlePointerCancel = () => {
    swipeRef.current = null;
  };

  // ثبت نظر از طریق API سرور
  const submitReview = async () => {
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanComment = text.trim();
    const convertedPhone = normalizePhone(phone);

    if (!cleanName || !level || !cleanComment || !convertedPhone) {
      alert(
        tr(
          "لطفاً همه فیلدهای ضروری را تکمیل کنید.",
          "Please complete all required fields."
        )
      );
      return;
    }

    if (!/^09\d{9}$/.test(convertedPhone)) {
      alert(
        tr(
          "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.",
          "Please enter a valid Iranian mobile number starting with 09."
        )
      );
      return;
    }

    if (!["A1", "A2", "B1", "B2"].includes(level)) {
      alert(
        tr(
          "لطفاً سطح زبان را انتخاب کنید.",
          "Please select your German level."
        )
      );
      return;
    }

    if (selectedImage && selectedImage.size > 10 * 1024 * 1024) {
      alert(
        tr(
          "حجم عکس اولیه نباید بیشتر از ۱۰ مگابایت باشد.",
          "Image size must not exceed 10 MB."
        )
      );
      return;
    }

    setIsSubmitting(true);

    try {
      let imageToUpload: File | null = selectedImage;

      if (selectedImage) {
        try {
          imageToUpload = await compressImage(selectedImage);
        } catch (error) {
          console.error("Image compression error:", error);

          alert(
            tr(
              "تبدیل عکس ناموفق بود. لطفاً عکس دیگری انتخاب کنید.",
              "Image processing failed. Please choose another image."
            )
          );
          return;
        }
      }

      const formData = new FormData();
      formData.append("name", cleanName);
      formData.append("level", level);
      formData.append("comment", cleanComment);
      formData.append("phone", convertedPhone);

      if (imageToUpload) {
        formData.append("image", imageToUpload);
      }

      const response = await fetch("/api/reviews", {
        method: "POST",
        body: formData,
        signal: AbortSignal.timeout(30000),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 409) {
          alert(
            tr(
              "شما قبلاً با این شماره نظر ثبت کرده‌اید.",
              "You have already submitted a review with this phone number."
            )
          );
        } else {
          alert(
            isEnglish
              ? "Failed to submit your review. Please try again."
              : result?.error ||
                  "ثبت نظر ناموفق بود. لطفاً دوباره تلاش کنید."
          );
        }

        return;
      }

      alert(
        tr(
          "نظر شما با موفقیت ثبت شد.",
          "Your review was submitted successfully."
        )
      );

      setName("");
      setLevel("");
      setText("");
      setPhone("");
      setSelectedImage(null);
      setSelectedImageName("");
      setShowForm(false);

      // دریافت دوباره نظرات برای نمایش اطلاعات تازه
      try {
        const refreshResponse = await fetch("/api/reviews", {
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });

        if (refreshResponse.ok) {
          const updatedReviews: Review[] = await refreshResponse.json();

          if (Array.isArray(updatedReviews)) {
            setReviews(updatedReviews);
          }
        }
      } catch (refreshError) {
        console.error("Reviews refresh error:", refreshError);
      }
    } catch (error) {
      console.error("Review submission error:", error);

      if (error instanceof Error && error.name === "TimeoutError") {
        alert(
          tr(
            "زمان درخواست تمام شد. قبل از تلاش دوباره، بررسی کن که نظر ثبت نشده باشد.",
            "The request timed out. Please check whether your review was submitted before trying again."
          )
        );
      } else {
        alert(
          tr(
            "ارتباط با سرور برقرار نشد. لطفاً اتصال را بررسی و دوباره تلاش کنید.",
            "Could not connect to the server. Please check your connection and try again."
          )
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="py-20 px-6 bg-gray-50 text-center overflow-hidden"
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <h2
        ref={randomTriggerRef}
        className="text-3xl font-bold text-blue-900 mb-12"
      >
        {tr("نظرات زبان‌آموزان", "Student Reviews")}
      </h2>

      <div
        className="relative flex flex-row-reverse justify-center items-center h-[380px] md:h-80 cursor-grab active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {isLoadingReviews ? (
          <p className="text-gray-500">
            {tr("در حال بارگذاری نظرات...", "Loading reviews...")}
          </p>
        ) : reviews.length === 0 ? (
          <p className="text-gray-500">
            {tr(
              "هنوز نظری برای نمایش وجود ندارد.",
              "No reviews available yet."
            )}
          </p>
        ) : (
          reviews.map((review, index) => {
            let position = "";

            if (index === active) {
              position =
                "translate-x-0 scale-100 opacity-100 blur-0 z-20";
            } else if (index === (active + 1) % reviews.length) {
              position =
                "translate-x-40 md:translate-x-72 scale-95 opacity-70 blur-[1px] z-10";
            } else {
              position =
                "-translate-x-40 md:-translate-x-72 scale-95 opacity-70 blur-[1px] z-10";
            }

            // متن مناسب بر اساس زبان سایت
            // در صورت نبود ترجمه انگلیسی، متن فارسی نمایش داده می‌شود
            const displayComment = isEnglish
              ? review.comment_en?.trim() || review.comment
              : review.comment;

            const commentDirection =
              isEnglish && review.comment_en?.trim()
                ? "ltr"
                : "rtl";

            return (
              <div
                key={`${review.full_name}-${index}`}
                className={`
                  absolute
                  w-[85vw] max-w-[300px] min-h-[350px]
                  md:w-80 md:min-h-[300px]
                  bg-white rounded-3xl
                  shadow-xl p-8
                  transition-all duration-700 ease-in-out
                  ${position}
                `}
              >
                <div className="flex flex-col">
                  <div className="flex-1 flex justify-center items-center pt-16">
                    <div className="absolute top-4 left-5 text-6xl text-blue-200 font-serif opacity-80 select-none">
                      ❝
                    </div>

                    <div
                      className="w-full text-center"
                      dir={commentDirection}
                    >
                      <p
                        ref={(element) => {
                          commentRefs.current[index] = element;
                        }}
                        className={`text-gray-700 leading-7 break-words whitespace-normal px-2 ${
                          expandedReview === index
                            ? "mt-6"
                            : "line-clamp-7"
                        }`}
                      >
                        "{displayComment}"
                      </p>

                      {longReviews.includes(index) && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedReview(
                              expandedReview === index ? null : index
                            )
                          }
                          className="text-blue-600 text-sm mt-2"
                        >
                          {expandedReview === index
                            ? tr("بستن", "Close")
                            : tr("ادامه مطلب", "Read more")}
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    className="absolute top-4 right-5 flex flex-row-reverse items-center gap-3"
                    dir="ltr"
                  >
                    {review.avatar_url ? (
                      <img
                        src={review.avatar_url}
                        alt={review.full_name}
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                        className="w-12 h-12 rounded-full object-cover border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">
                        {review.full_name?.charAt(0)}
                      </div>
                    )}

                    <div className="flex flex-col order-2">
                      <h3 className="font-bold text-blue-900">
                        {review.full_name}
                      </h3>

                      <span className="text-gray-500 text-sm">
                        {tr(
                          `سطح ${review.level}`,
                          `Level ${review.level}`
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <span className="px-4 py-1 rounded-full bg-white shadow text-gray-600 text-sm font-medium">
          {reviews.length === 0 ? 0 : active + 1} / {reviews.length}
        </span>
      </div>

      <div className="flex flex-row-reverse justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={prevReview}
          disabled={reviews.length <= 1}
          className="bg-gray-200 px-6 py-3 rounded-full disabled:opacity-50"
        >
          {tr("قبلی", "Previous")}
        </button>

        <button
          type="button"
          onClick={nextReview}
          disabled={reviews.length <= 1}
          className="bg-blue-900 text-white px-6 py-3 rounded-full disabled:opacity-50"
        >
          {tr("بعدی", "Next")}
        </button>

        <button
          type="button"
          onClick={() => setShowForm((previous) => !previous)}
          className="border border-blue-900 text-blue-900 px-6 py-3 rounded-full"
        >
          {tr("ثبت نظر", "Write a Review")}
        </button>
      </div>

      {showForm && (
        <div
          className="max-w-md mx-auto mt-10 bg-white p-8 rounded-3xl shadow-lg"
          dir={isEnglish ? "ltr" : "rtl"}
        >
          <h3 className="text-xl font-bold text-blue-900 mb-6">
            {tr("ثبت نظر شما", "Write Your Review")}
          </h3>

          <input
            type="text"
            placeholder={tr("نام و نام خانوادگی", "Full Name")}
            value={name}
            maxLength={100}
            onChange={(event) => setName(event.target.value)}
            className="w-full border rounded-xl p-3 mb-4"
          />

          <input
            type="tel"
            inputMode="tel"
            placeholder={tr("شماره تلفن", "Phone Number")}
            value={phone}
            maxLength={15}
            onChange={(event) => setPhone(event.target.value)}
            className="w-full border rounded-xl p-3 mb-4"
            dir="ltr"
          />

          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            className="w-full border rounded-xl p-3 mb-4"
          >
            <option value="">
              {tr("انتخاب سطح زبان", "Select Your Level")}
            </option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
          </select>

          <textarea
            placeholder={tr("نظر شما", "Your Review")}
            value={text}
            maxLength={3000}
            onChange={(event) => setText(event.target.value)}
            className="w-full border rounded-xl p-3 h-32 mb-4"
            dir={isEnglish ? "ltr" : "rtl"}
          />

          <label className="w-full border rounded-xl p-3 mb-2 block text-gray-600 cursor-pointer text-center">
            {selectedImageName
              ? tr("عکس انتخاب شد ✅", "Image selected ✅")
              : tr(
                  "انتخاب پروفایل (اختیاری)",
                  "Choose Profile Picture (Optional)"
                )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  setSelectedImage(file);
                  setSelectedImageName(file.name);
                }
              }}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={submitReview}
            disabled={isSubmitting}
            className="w-full bg-blue-900 text-white py-3 rounded-xl disabled:opacity-50"
          >
            {isSubmitting
              ? tr("در حال ارسال...", "Submitting...")
              : tr("ارسال نظر", "Submit Review")}
          </button>
        </div>
      )}
    </section>
  );
}
