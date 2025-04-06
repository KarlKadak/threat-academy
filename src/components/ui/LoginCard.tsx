import { FC } from "react";
import { Card, CardContent } from "./card";
import { Separator } from "./separator";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { useTranslations } from "next-intl";
import { OAuthLoginButton } from "./OAuthLoginButton";

type Props = {
  className?: string;
};

export const LoginCard: FC<Props> = ({ className }) => {
  const t = useTranslations("login");
  return (
    <Card className={className}>
      <CardContent>
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:min-h-80">
          <div className="flex flex-col gap-8 items-center justify-between mx-4">
            <h1 className="text-2xl font-bold">
              {t("log-in")} / {t("sign-up")}
            </h1>
            <span className="text-sm flex flex-col gap-2">
              <span>{t("benefits-title")}</span>
              <ul className="list-disc list-inside">
                {[1, 2, 3].map((i) => {
                  return (
                    <li key={i} className="text-sm">
                      {t(`benefits-${i}`)}
                    </li>
                  );
                })}
              </ul>
            </span>
            <div className="flex gap-4">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
          </div>
          <Separator
            orientation="vertical"
            className="display-none md:display-block"
          />
          <div className="flex items-center justify-center">
            <div className="grid grid-cols-[1fr_1fr] h-fit w-full gap-4 justify-center">
              <OAuthLoginButton provider="google" />
              <OAuthLoginButton provider="facebook" />
              <OAuthLoginButton provider="apple" />
              <OAuthLoginButton provider="twitter" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
