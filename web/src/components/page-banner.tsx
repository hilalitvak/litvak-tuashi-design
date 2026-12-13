import Image from "next/image";
import { img } from "@/lib/images";

type Props = {
  image: string;
  /** ריק כברירת מחדל: ברוב העמודים הצילום הוא רקע דקורטיבי לכותרת. */
  alt?: string;
  title: string;
  /** שורה קטנה מתחת לכותרת, למשל שם הסטודיו בעמוד הבית. */
  caption?: string;
  subtitle?: string;
  /** גובה מלא לעמוד הבית, נמוך יותר לעמודים פנימיים. */
  full?: boolean;
  children?: React.ReactNode;
  priority?: boolean;
};

export function PageBanner({
  image,
  alt = "",
  title,
  caption,
  subtitle,
  full = false,
  children,
  priority = false,
}: Props) {
  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden ${
        full ? "min-h-[44vh] pt-16" : "min-h-[32vh] pt-16"
      }`}
    >
      <Image
        src={img(image)}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div className="banner-veil absolute inset-0" />

      <div className="relative mx-auto max-w-4xl px-5 py-8 text-center sm:px-8">
        <h1
          className={`font-display font-light leading-tight text-canvas ${
            full ? "text-3xl sm:text-4xl lg:text-5xl" : "text-3xl sm:text-4xl"
          }`}
        >
          {title}
        </h1>
        {caption && (
          <p className="mt-3 text-sm font-medium text-sand drop-shadow sm:text-base">
            {caption}
          </p>
        )}
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-canvas/85 sm:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
