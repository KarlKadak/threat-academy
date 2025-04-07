import { AccountInfoCard } from "@/components/ui/AccountInfoCard";
import { currentUser } from "@clerk/nextjs/server";
import { FC } from "react";

const AccountPage: FC = async () => {
  const user = await currentUser();

  return (
    <div className="flex justify-center items-center min-h-screen">
      <AccountInfoCard user={user} />
    </div>
  );
};

export default AccountPage;
