import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { FC } from "react";
import { LoginButton } from "./LoginButton";
import { useTranslations } from "next-intl";
import { SwitchersBlock } from "./SwitchersBlock";

export const NavBar: FC = () => {
  const t = useTranslations("nav-bar");
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link
          href="/"
          className="flex gap-2 text-2xl font-bold items-center w-[32px] h-[32px]"
        >
          <Image
            className="text-white"
            src="/logo-outlined-white.svg"
            alt="Threat Academy logo"
            width={40}
            height={40}
            priority
          />
          <span className="whitespace-nowrap">Threat Academy</span>
        </Link>
        <nav className="hidden md:block">
          <ul className="flex space-x-4 justify-center items-center font-bold">
            <li className="hidden lg:block">
              <Link href="/" className="hover:underline">
                {t("home")}
              </Link>
            </li>
            <li className="hidden lg:block">
              <Link href="/scenarios" className="hover:underline">
                {t("scenarios")}
              </Link>
            </li>
            <li className="hidden lg:block">
              <Link href="/leaderboards" className="hover:underline">
                {t("leaderboards")}
              </Link>
            </li>
            <li className="hidden lg:block">
              <LoginButton className="bg-white hover:bg-primary hover:text-white border-1 border-white text-primary font-bold" />
            </li>
            <li className="text-primary [&>*]::bg-white">
              <SwitchersBlock variant="navbar" />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
