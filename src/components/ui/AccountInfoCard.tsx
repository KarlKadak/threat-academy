import { FC } from "react";
import { Card } from "./card";
import { LogoutButton } from "./LogoutButton";
import { getTranslations } from "next-intl/server";
import { SwitchersBlock } from "./SwitchersBlock";
import { UserWithGameStatesSelectResult } from "@/db/user";
import { gameEnum } from "@/db/schema";

type Props = {
  user: UserWithGameStatesSelectResult;
  className?: string;
};

export const AccountInfoCard: FC<Props> = async ({ user, className }) => {
  const t = await getTranslations("account");
  const tAuth = await getTranslations("auth");
  return (
    <Card className={`p-4 w-fit h-fit ${className}`}>
      <h1 className="font-bold text-2xl">{tAuth("your-account")}</h1>
      <div className="flex flex-row gap-4">
        <div>
          <p className="font-bold">{t("username")}</p>
          <p>{user.username}</p>
        </div>
        <div>
          <p className="font-bold">{t("high-scores")}</p>
          <div>
            {gameEnum.enumValues.map((game) => {
              const gameState = user.gameStates.find(
                (state) => state.game === game
              );
              return (
                <div key={game}>
                  game: {game}
                  <br />
                  score: {gameState?.highScore ? gameState.highScore : "N/A"}
                  <br />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <LogoutButton />
      </div>
      <SwitchersBlock className="flex justify-center" />
    </Card>
  );
};
