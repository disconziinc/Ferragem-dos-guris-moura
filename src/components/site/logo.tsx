import { cn } from "@/lib/utils";
import { business, images } from "@/data/site";

export function Logo({
  className,
  imageClassName,
  showText = true,
  inverted = false,
}: {
  className?: string;
  imageClassName?: string;
  showText?: boolean;
  inverted?: boolean;
}) {
  return (
    <span className={cn("flex min-w-0 items-center gap-3", className)}>
      <img
        src={images.logo}
        alt={`Logotipo da ${business.name}`}
        width={112}
        height={82}
        className={cn(
          "h-11 w-auto shrink-0 rounded-xl object-cover shadow-soft ring-1 ring-brand-yellow-deep/40",
          imageClassName,
        )}
      />
      {showText && (
        <span className="min-w-0 leading-none">
          <span
            className={cn(
              "block truncate font-display text-[0.95rem] tracking-tight sm:text-base",
              inverted ? "text-white" : "text-navy",
            )}
          >
            FERRAGEM DOS GURIS
          </span>
          <span className="mt-1 block text-[0.7rem] font-semibold tracking-[0.32em] text-brand-yellow-deep">
            MOURA
          </span>
        </span>
      )}
    </span>
  );
}
