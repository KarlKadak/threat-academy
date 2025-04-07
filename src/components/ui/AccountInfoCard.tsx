import { User } from "@clerk/nextjs/server";
import { FC } from "react";
import { Card } from "./card";
import { LogoutButton } from "./LogoutButton";
import { getTranslations } from "next-intl/server";
import { SwitchersBlock } from "./SwitchersBlock";

type Props = {
  user: User | null | undefined;
  className?: string;
};

export const AccountInfoCard: FC<Props> = async ({ user, className }) => {
  const t = await getTranslations("account");
  const tAuth = await getTranslations("auth");
  return (
    <Card className={`p-4 w-fit h-fit ${className}`}>
      <h1 className="font-bold text-2xl">{tAuth("your-account")}</h1>
      <div className="flex flex-row gap-6 flex-wrap justify-between">
        {user ? (
          <>
            <div>
              <p className="font-bold">{t("id")}</p>
              <p>{user.id}</p>
              <p className="font-bold">{t("first-name")}</p>
              <p>{user.firstName}</p>
              <p className="font-bold">{t("last-name")}</p>
              <p>{user.lastName}</p>
              <p className="font-bold">{t("email")}</p>
              <p>
                {user.emailAddresses
                  ?.map((email) => email.emailAddress)
                  .join(", ")}
              </p>
            </div>
            <div>
              <p className="font-bold">{t("phone-number")}</p>
              <p>
                {user.phoneNumbers
                  ?.map((phone) => phone.phoneNumber)
                  .join(", ") || "-"}
              </p>
              <p className="font-bold">{t("linked-accounts")}</p>
              <p>
                {user.externalAccounts
                  ?.map((account) => account.provider)
                  .join(", ")}
              </p>
              <p>
                {user.externalAccounts
                  ?.map((account) => account.externalId)
                  .join(", ")}
              </p>
            </div>
          </>
        ) : (
          <>
            <p>{t("no-data")}</p>
          </>
        )}
      </div>
      <div className="flex justify-center">
        <LogoutButton />
      </div>
      <SwitchersBlock className="flex justify-center" />
    </Card>
  );
};
