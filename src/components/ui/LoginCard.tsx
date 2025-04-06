import { FC, JSX } from "react";
import { Card, CardContent } from "./card";
import { Separator } from "./separator";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { useTranslations } from "next-intl";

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
                {Array(3)
                  .keys()
                  .map((i) => {
                    return (
                      <li key={i} className="text-sm">
                        {t(`benefits-${i + 1}`)}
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
              <BrandButton logo={<GoogleLogo />} className="bg-google" />
              <BrandButton logo={<FacebookLogo />} className="bg-facebook" />
              <BrandButton logo={<AppleLogo />} className="bg-apple" />
              <BrandButton
                logo={<TwitterLogo />}
                className="bg-twitter dark:text-black"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const BrandButton: FC<{ logo: JSX.Element; className: string }> = ({
  logo,
  className,
}) => {
  return (
    <button
      className={`flex w-full h-fit py-2 rounded text-white shadow-sm cursor-pointer justify-center ${className}`}
    >
      {logo}
    </button>
  );
};

const buildLogo = (path: string) => {
  return (
    <svg width="24px" height="24px" fill="currentColor">
      <path d={path} />
    </svg>
  );
};

const GoogleLogo: FC = () =>
  buildLogo(
    "M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"
  );

const FacebookLogo: FC = () =>
  buildLogo(
    "M12,2C6.477,2,2,6.477,2,12c0,5.013,3.693,9.153,8.505,9.876V14.65H8.031v-2.629h2.474v-1.749 c0-2.896,1.411-4.167,3.818-4.167c1.153,0,1.762,0.085,2.051,0.124v2.294h-1.642c-1.022,0-1.379,0.969-1.379,2.061v1.437h2.995 l-0.406,2.629h-2.588v7.247C18.235,21.236,22,17.062,22,12C22,6.477,17.523,2,12,2z"
  );

const AppleLogo: FC = () =>
  buildLogo(
    "M 16.125 1 C 14.972 1.067 13.648328 1.7093438 12.861328 2.5273438 C 12.150328 3.2713438 11.589359 4.3763125 11.818359 5.4453125 C 13.071359 5.4783125 14.329031 4.8193281 15.082031 3.9863281 C 15.785031 3.2073281 16.318 2.12 16.125 1 z M 16.193359 5.4433594 C 14.384359 5.4433594 13.628 6.5546875 12.375 6.5546875 C 11.086 6.5546875 9.9076562 5.5136719 8.3476562 5.5136719 C 6.2256562 5.5146719 3 7.4803281 3 12.111328 C 3 16.324328 6.8176563 21 8.9726562 21 C 10.281656 21.013 10.599 20.176969 12.375 20.167969 C 14.153 20.154969 14.536656 21.011 15.847656 21 C 17.323656 20.989 18.476359 19.367031 19.318359 18.082031 C 19.922359 17.162031 20.170672 16.692344 20.638672 15.652344 C 17.165672 14.772344 16.474672 9.1716719 20.638672 8.0136719 C 19.852672 6.6726719 17.558359 5.4433594 16.193359 5.4433594 z"
  );

const TwitterLogo: FC = () =>
  buildLogo(
    "M 2.8671875 3 L 9.7363281 12.818359 L 2.734375 21 L 5.3808594 21 L 10.919922 14.509766 L 15.460938 21 L 21.371094 21 L 14.173828 10.697266 L 20.744141 3 L 18.138672 3 L 12.996094 9.0097656 L 8.7988281 3 L 2.8671875 3 z"
  );
