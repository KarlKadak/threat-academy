// filepath: /workspace/src/app/[locale]/leaderboards/page.tsx
import {
  getCurrentUserRankByGameCmd,
  getTopPlayersByGameCmd,
} from "@/cmd/leaderboard";
import { LeaderboardTable } from "@/components/ui/LeaderboardTable";
import { gameEnum } from "@/db/schema";
import { getTranslations } from "next-intl/server";
import { FC } from "react";

const LeaderboardsPage: FC = async () => {
  const t = await getTranslations("leaderboards-page");

  // For each game type, get top 3 players and current user's rank
  const leaderboardData = await Promise.all(
    gameEnum.enumValues.map(async (game) => {
      const topPlayers = await getTopPlayersByGameCmd(game, 3);
      const currentUserRank = await getCurrentUserRankByGameCmd(game);

      return {
        game,
        topPlayers,
        currentUserRank,
      };
    })
  );

  return (
    <div className="container p-4 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{t("title")}</h1>
        <p className="text-muted-foreground mt-2">{t("description")}</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {leaderboardData.map(({ game, topPlayers, currentUserRank }) => (
          <LeaderboardTable
            key={game}
            game={game}
            topPlayers={topPlayers}
            currentUserRank={currentUserRank}
          />
        ))}
      </div>
    </div>
  );
};

export default LeaderboardsPage;
