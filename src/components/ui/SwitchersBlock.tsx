import { FC } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

type Props = {
  className?: string;
};

export const SwitchersBlock: FC<Props> = ({ className }) => {
  return (
    <div className={`flex gap-4 ${className}`}>
      <LanguageSwitcher />
      <ThemeSwitcher />
    </div>
  );
};
