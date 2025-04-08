"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FC } from "react";
import { useTranslations } from "next-intl";
import { SwitchersBlockVariant } from "@/types/variants";

const themeOptions = ["light", "dark", "system"];

const baseClassName = "cursor-pointer";
const navbarClassName =
  "bg-white dark:bg-white text-primary dark:text-primary border-1 dark:border-white focus-visible:border-white transition-colors hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white";

const getClassName = (variant?: SwitchersBlockVariant) => {
  switch (variant) {
    case "navbar":
      return `${baseClassName} ${navbarClassName}`;
    default:
      return `${baseClassName}`;
  }
};

type Props = {
  variant?: SwitchersBlockVariant;
};

export const ThemeSwitcher: FC<Props> = ({ variant }) => {
  const { setTheme } = useTheme();
  const t = useTranslations("theme");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className={getClassName(variant)}>
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {themeOptions.map((option) => (
          <DropdownMenuItem
            onClick={() => setTheme(option)}
            className="cursor-pointer"
            key={option}
          >
            {t(option)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
