import { getBadgesCmd } from "@/cmd/badge";
import { getUserWithGameStatesCmd } from "@/cmd/user";
import { FC } from "react";
import { UserProfile } from "@/components/ui/UserProfile";

const AccountPage: FC = async () => {
  const user = await getUserWithGameStatesCmd();
  const badges = await getBadgesCmd();

  return (
    <div className="container p-4 md:p-8 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <UserProfile user={user} badges={badges} />
      </div>
    </div>
  );
};

export default AccountPage;
