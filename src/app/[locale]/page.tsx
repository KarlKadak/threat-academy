import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("homepage");
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-center">
        <Image
          src="/logo-colored.svg"
          alt="Threat Academy logo"
          width={180}
          height={38}
          priority
        />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-[-.01em] text-center">
          Threat Academy
        </h1>
        <span className="text-2xl sm:text-2xl font-semibold tracking-[-.01em] text-center">
          by Karl Kadak
        </span>
        <span className="text-sm sm:text-base font-normal tracking-[-.01em] text-center">
          {t("under-construction")}
          <br />
          {t("check-later")}
        </span>
        <div className="flex gap-4">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </main>
    </div>
  );
}
