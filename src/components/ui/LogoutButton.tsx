"use client";

import { FC, useState } from "react";
import { Button } from "./button";
import { useClerk } from "@clerk/nextjs";
import { useTranslations } from "next-intl";

export const LogoutButton: FC = () => {
  const { signOut } = useClerk();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const t = useTranslations("auth");

  const handleLogout = () => {
    setIsSigningOut(true);
    signOut({ redirectUrl: "/" });
    setIsSigningOut(false);
  };

  return (
    <Button
      onClick={handleLogout}
      className={`cursor-pointer ${isSigningOut ? "opacity-50" : ""}`}
      disabled={isSigningOut}
    >
      {isSigningOut ? t("logging-out") : t("log-out")}
    </Button>
  );
};
