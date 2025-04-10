import { getUserWithGameStatesCmd } from "@/cmd/user";
import { AccountInfoCard } from "@/components/ui/AccountInfoCard";
import { FC } from "react";

const AccountPage: FC = async () => {
  const user = await getUserWithGameStatesCmd();
  return (
    <div className="justify-items-center p-8">
      <AccountInfoCard user={user} className="row-start-2" />
    </div>
  );
};

export default AccountPage;
