import { FC } from "react";
import { Card } from "./card";
import { UserWithGameStatesSelectResult } from "@/db/user";
import { BadgeSelectResult, gameEnum } from "@/db/schema";
import { getTranslations } from "next-intl/server";
import { LogoutButton } from "./LogoutButton";
import { Separator } from "./separator";
import { SwitchersBlock } from "./SwitchersBlock";
import { UserBadge } from "./UserBadge";
import { GameScoreCard } from "./GameScoreCard";
import { User } from "lucide-react";
import { getGameAssets } from "@/gameAssets/getGameAssets";

type Props = {
  user: UserWithGameStatesSelectResult;
  badges: BadgeSelectResult[];
};

export const UserProfile: FC<Props> = async ({ user, badges }) => {
  const t = await getTranslations("account");

  return (
    <>
      {/* User info card - 4 columns on large screens */}
      <Card className="p-6 lg:col-span-4">
        <div className="flex flex-col items-center gap-4">
          <div className="bg-muted rounded-full p-6">
            <User className="w-12 h-12" />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{user.username}</h2>
            <p className="text-muted-foreground">
              {t("achievements")}: {badges.length}
            </p>
          </div>
          <Separator />
          <div className="flex justify-center gap-4 w-full">
            <LogoutButton />
          </div>
          <SwitchersBlock className="flex justify-center" />
        </div>
      </Card>

      {/* Game scores section - 8 columns on large screens */}
      <Card className="p-6 lg:col-span-8">
        <h2 className="text-xl font-bold mb-4">{t("game-history")}</h2>
        <div className="flex flex-col gap-4">
          {gameEnum.enumValues.map((game) => {
            const gameState = user.gameStates.find(
              (state) => state.game === game
            );
            const gameAssets = getGameAssets(game);
            const progressPercent = Math.round(
              ((gameState?.currentProgress ?? 0) /
                (gameAssets.customProgressBadgeThreshold ??
                  gameAssets.gameProgressMax +
                    gameAssets.introSlides.length -
                    1)) *
                100
            );
            return (
              <GameScoreCard
                key={game}
                game={game}
                score={gameState?.highScore}
                progress={progressPercent}
              />
            );
          })}
        </div>
      </Card>

      {/* Badges section - full width */}
      <Card className="p-6 lg:col-span-12">
        <h2 className="text-xl font-bold mb-4">{t("badges-title")}</h2>
        {badges.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <UserBadge key={badge.id} badge={badge} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">{t("no-badges")}</p>
        )}
      </Card>
    </>
  );
};
