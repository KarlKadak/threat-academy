import { FC } from "react";
import { Card, CardContent } from "./card";
import { Separator } from "./separator";
import { useTranslations } from "next-intl";
import { OAuthButtonsBlock } from "./OAuthButtonsBlock";
import { SwitchersBlock } from "./SwitchersBlock";

type Props = {
  className?: string;
};

export const LoginCard: FC<Props> = ({ className }) => {
  const t = useTranslations("login");
  const tAuth = useTranslations("auth");
  return (
    <Card className={className}>
      <CardContent>
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:min-h-80">
          <div className="flex flex-col gap-8 items-center justify-between mx-4">
            <h1 className="text-2xl font-bold">
              {tAuth("log-in")} / {tAuth("sign-up")}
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
            <SwitchersBlock />
          </div>
          <Separator
            orientation="vertical"
            className="display-none md:display-block"
          />
          <OAuthButtonsBlock />
        </div>
      </CardContent>
    </Card>
  );
};
