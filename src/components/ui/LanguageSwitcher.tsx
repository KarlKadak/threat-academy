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

const localeOptions = [
  { value: "en", label: "English" },
  { value: "et", label: "Eesti" },
];

export const LanguageSwitcher: FC = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const onChange = (newLocale: string) => {
    currentLocale !== newLocale &&
      startTransition(() => {
        router.replace(pathname, { locale: newLocale });
      });
  };

  return (
    <>
      <Select
        value={currentLocale}
        onValueChange={onChange}
        disabled={isPending}
      >
        <SelectTrigger className="w-[140px] cursor-pointer">
          <SelectIcon>
            <Globe />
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
