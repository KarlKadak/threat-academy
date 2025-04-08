import { AccountInfoCard } from "@/components/ui/AccountInfoCard";
import { currentUser } from "@clerk/nextjs/server";
import { FC } from "react";

const AccountPage: FC = async () => {
  const user = await currentUser();

  return (
    <div className="justify-items-center p-8">
      <AccountInfoCard user={user} className="row-start-2" />
    </div>
  );
};

export default AccountPage;
