import type { Locale } from "@/i18n/config";
import { siteConfig } from "@/lib/config";

type Props = {
  locale: Locale;
  variant: "block" | "inline";
};

const buttonClassName =
  "inline-flex items-center rounded-full border border-[var(--brand)]/35 px-4 py-1.5 text-sm font-medium text-[var(--brand)] transition hover:border-[var(--brand)] hover:bg-[rgba(15,107,92,0.06)]";

export function SupportDonate({ locale, variant }: Props) {
  if (locale !== "ru") return null;

  const button = (
    <a
      href={siteConfig.yoomoneyDonateUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClassName}
    >
      Поддержать
    </a>
  );

  if (variant === "inline") {
    return <div className="mt-3">{button}</div>;
  }

  return (
    <div className="mt-10 border-t border-[var(--line)] pt-8">
      <p className="text-[var(--ink-soft)] leading-relaxed">
        Проект бесплатный. Ваша поддержка позволяет развивать его дальше
      </p>
      <div className="mt-4">{button}</div>
    </div>
  );
}
