import { Link } from "@/i18n/navigation";
import { Button } from "./button";
import { currentUser } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";
import { FC } from "react";

type Props = {
  className?: string;
};

export const LoginButton: FC<Props> = async ({ className }) => {
  const user = await currentUser();
  const t = await getTranslations("auth");
  return (
    <Link href={user ? "account" : "/login"}>
      <Button className={`cursor-pointer ${className}`}>
        {t(user ? "your-account" : "log-in")}
      </Button>
    </Link>
  );
};
