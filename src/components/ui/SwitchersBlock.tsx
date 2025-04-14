import { FC } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { SwitchersBlockVariant } from "@/types/variants";

type Props = {
  variant?: SwitchersBlockVariant;
  className?: string;
};

export const SwitchersBlock: FC<Props> = ({ variant, className }) => {
  return (
    <div className={`flex gap-4 ${className}`}>
      <LanguageSwitcher variant={variant} />
      <ThemeSwitcher variant={variant} />
    </div>
  );
};
