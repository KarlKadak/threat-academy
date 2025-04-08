"use client";

import { useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { FC } from "react";
import { Button } from "./button";

export const ToggleLanguageHomeButton: FC = () => {
  const t = useTranslations("homepage");
  const locale = useLocale();
  const router = useRouter();
  const toggleLocale = () => {
    const newLocale = locale === "en" ? "et" : "en";
    router.replace("/", { locale: newLocale });
  };

  return (
    <Button
      variant="secondary"
      size="lg"
      onClick={toggleLocale}
      className="cursor-pointer font-bold"
    >
      {t("language-button")}
    </Button>
  );
};
