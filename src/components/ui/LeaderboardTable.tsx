// filepath: /workspace/src/components/ui/LeaderboardTable.tsx
import { LeaderboardEntry } from "@/db/leaderboard";
import { Game } from "@/db/schema";
import { getTranslations } from "next-intl/server";
import { FC } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";
import { Medal, Trophy, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  game: Game;
  topPlayers: LeaderboardEntry[];
  currentUserRank: LeaderboardEntry | null;
  className?: string;
};

const RankIcon: FC<{ rank: number }> = ({ rank }) => {
  switch (rank) {
    case 1:
      return <Trophy className="h-5 w-5 text-yellow-500" />;
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />;
    case 3:
      return <Medal className="h-5 w-5 text-amber-700" />;
    default:
      return null;
  }
};

export const LeaderboardTable: FC<Props> = async ({
  game,
  topPlayers,
  currentUserRank,
  className,
}) => {
  const t = await getTranslations("leaderboards-page");

  // Check if current user is not in top players
  const showCurrentUser =
    currentUserRank &&
    !topPlayers.some((player) => player.userId === currentUserRank.userId);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle>{t(`games.${game}`)}</CardTitle>
      </CardHeader>
      <CardContent>
        {topPlayers.length > 0 ? (
          <>
            <div className="mb-2 text-sm font-medium">{t("top-players")}</div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">{t("rank")}</TableHead>
                  <TableHead>{t("user")}</TableHead>
                  <TableHead className="text-right">{t("score")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topPlayers.map((player) => (
                  <TableRow key={player.userId}>
                    <TableCell className="flex items-center gap-2">
                      <RankIcon rank={player.rank} />
                      {player.rank}
                    </TableCell>
                    <TableCell className="font-medium">
                      {player.username}
                    </TableCell>
                    <TableCell className="text-right">
                      {player.highScore}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {showCurrentUser && (
              <>
                <div className="mt-6 mb-2 text-sm font-medium">
                  {t("your-position")}
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">{t("rank")}</TableHead>
                      <TableHead>{t("user")}</TableHead>
                      <TableHead className="text-right">{t("score")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="bg-muted/50">
                      <TableCell>{currentUserRank.rank}</TableCell>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {currentUserRank.username}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {currentUserRank.highScore}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </>
            )}
          </>
        ) : (
          <div className="text-center text-muted-foreground py-6">
            {t("empty-leaderboard")}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
