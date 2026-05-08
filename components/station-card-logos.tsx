"use client";

/** مسارات ثابتة من `public/` — ملاحظة حساسية الاسم: happy_logo.PNG */
export const STATION_MAHMAL_LOGO_SRC = "/Almahmal.png";
export const STATION_HAPPY_LOGO_SRC = "/happy_logo.PNG";

/** تخصيص اختياري لمواضع/قياسات الشعارات لكل بطاقة */
export type StationLogoLayoutTweak = {
  happyTop?: string;
  mahmalTop?: string;
  happyCorner?: string;
  mahmalCorner?: string;
  happyImg?: string;
  mahmalImg?: string;
};

/**
 * المحمل يمين، Happiness Team يسار.
 * المواضع والأحجام كنِسَب من البطاقة؛ يمكن تجاوزها بـ `tweak`.
 */
export function StationCardLogos({
  tweak,
}: {
  tweak?: StationLogoLayoutTweak;
}) {
  const happyTop = tweak?.happyTop ?? "top-[24%]";
  // المحمل (869×400 ≈ 2.17:1) أضيق عرضًا وأقصر ارتفاعًا من قاصد المربّع؛
  // العرض الأقصى يُساوي الآن عرض قاصد البصري (~813px على 2160) والـ top
  // تُعدَّل لتثبيت المركز العمودي عند نفس موضع قاصد السابق (≈ 31% من الارتفاع).
  const mahmalTop = tweak?.mahmalTop ?? "top-[26.4%]";
  const happyCorner =
    tweak?.happyCorner ?? "left-[12.5%] sm:left-[13.5%]";
  const mahmalCorner =
    tweak?.mahmalCorner ?? "right-[15%] sm:right-[15.5%]";
  const happyImg =
    tweak?.happyImg ??
    "max-h-[12.9%] max-w-[42%] sm:max-h-[13.3%] sm:max-w-[42%]";
  const mahmalImg =
    tweak?.mahmalImg ??
    "max-h-[9.2%] max-w-[30%] sm:max-h-[9.4%] sm:max-w-[30%]";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[35]"
    >
      <img
        src={STATION_HAPPY_LOGO_SRC}
        alt=""
        decoding="async"
        draggable={false}
        className={`pointer-events-none absolute ${happyTop} ${happyCorner} h-auto w-auto object-contain ${happyImg}`}
      />
      <img
        src={STATION_MAHMAL_LOGO_SRC}
        alt=""
        decoding="async"
        draggable={false}
        className={`pointer-events-none absolute ${mahmalTop} ${mahmalCorner} h-auto w-auto object-contain ${mahmalImg}`}
      />
    </div>
  );
}
