"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./select";
import { useLocale } from "next-intl";
import { FC, useTransition } from "react";
import { SelectIcon } from "@radix-ui/react-select";
import { Globe } from "lucide-react";
import { SwitchersBlockVariant } from "@/types/variants";

const localeOptions = [
  { value: "en", label: "English" },
  { value: "et", label: "Eesti" },
];

const baseClassName = "w-[140px] cursor-pointer focus-visible:border-white";
const navbarClassName =
  "bg-white dark:bg-white text-primary dark:text-primary border-1 border-white dark:border-white transition-colors hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white";
const navbarClassNameIconProps =
  "[&_*]:transition-colors [&_*]:text-primary hover:[&_*]:text-white";

const getClassName = (variant?: SwitchersBlockVariant) => {
  switch (variant) {
    case "navbar":
      return `${baseClassName} ${navbarClassName} ${navbarClassNameIconProps}`;
    default:
      return `${baseClassName}`;
  }
};

type Props = {
  variant?: SwitchersBlockVariant;
};

export const LanguageSwitcher: FC<Props> = ({ variant }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const onChange = (newLocale: string) => {
    if (currentLocale !== newLocale) {
      startTransition(() => {
        router.replace(pathname, { locale: newLocale });
      });
    }
  };

  return (
    <>
      <Select
        value={currentLocale}
        onValueChange={onChange}
        disabled={isPending}
      >
        <SelectTrigger className={getClassName(variant)}>
          <SelectIcon>
            <Globe className="languageSwitcherIcon" />
          </SelectIcon>
          <SelectValue placeholder={currentLocale} />
        </SelectTrigger>
        <SelectContent>
          {localeOptions.map((loc) => (
            <SelectItem
              key={loc.value}
              value={loc.value}
              className="cursor-pointer"
            >
              {loc.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
};
