import { Button } from "@/components/ui/button";
import { SwitchersBlock } from "@/components/ui/SwitchersBlock";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@clerk/nextjs/server";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("homepage");
  const user = await currentUser();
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
        <Link href={user ? "account" : "/login"}>
          <Button className="cursor-pointer">
            {t(user ? "your-account" : "log-in")}
          </Button>
        </Link>
        <SwitchersBlock />
      </main>
    </div>
  );
}
