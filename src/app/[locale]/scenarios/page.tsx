import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Mail, WormIcon, Lock } from "lucide-react";
import { currentUser } from "@clerk/nextjs/server";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FC } from "react";
import { getUserWithGameStatesCmd } from "@/cmd/user";
import { GameStateSelectResult } from "@/db/schema";
import { getGameAssetsFromRouteSlug } from "@/gameAssets/getGameAssets";

type Scenario = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  lengthMinutes: number;
  progress: number;
};

const getScenarios = async (
  gameStates: GameStateSelectResult[]
): Promise<Omit<Scenario, "title" | "description" | "progress">[]> => {
  const t = await getTranslations("scenarios-page");
  return [
    {
      id: "phishing-frenzy",
      icon: <Mail className="w-8 h-8" />,
      lengthMinutes: 10,
    },
    {
      id: "malware-mayhem",
      icon: <WormIcon className="w-8 h-8" />,
      lengthMinutes: 10,
    },
    {
      id: "password-perils",
      icon: <Lock className="w-8 h-8" />,
      lengthMinutes: 5,
    },
  ];
};

const ScenariosPage = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  // Enable static rendering
  setRequestLocale((await params).locale);

  const t = await getTranslations("scenarios-page");
  const user = await currentUser();

  // Get game states for progress bars
  const { gameStates }: { gameStates: GameStateSelectResult[] } = user
    ? await getUserWithGameStatesCmd()
    : { gameStates: [] };
  const scenarios = await getScenarios(gameStates);

  return (
    <div className="flex flex-col p-8">
      <main className="flex-grow container mx-auto">
        <h1 className="text-3xl font-bold mb-6">{t("title")}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((scenario, index) => {
            const scenarioFull = {
              ...scenario,
              title: t(`scenarios.${scenario.id}.title`),
              description: t(`scenarios.${scenario.id}.description`),
              progress:
                gameStates.find(
                  (gameState) =>
                    gameState.game ===
                    getGameAssetsFromRouteSlug(scenario.id).game
                )?.currentProgress ?? 0,
            };
            return (
              <ScenarioCard
                key={scenario.id}
                scenario={scenarioFull}
                isUserLoggedIn={!!user}
                className={
                  index === scenarios.length - 1 && scenarios.length % 2 !== 0
                    ? "md:col-span-2 md:w-1/2 md:mx-auto"
                    : ""
                }
              />
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default ScenariosPage;

type ScenarioCardProps = {
  scenario: Scenario;
  isUserLoggedIn: boolean;
  className?: string;
};

const ScenarioCard: FC<ScenarioCardProps> = async ({
  scenario,
  isUserLoggedIn,
  className,
}) => {
  const t = await getTranslations("scenarios-page");
  const gameAssets = getGameAssetsFromRouteSlug(scenario.id);
  const progressPercent = Math.round(
    (scenario.progress /
      (gameAssets.customProgressBadgeThreshold ??
        gameAssets.gameProgressMax + gameAssets.introSlides.length - 1)) *
      100
  );
  return (
    <Card className={`flex flex-col justify-between ${className}`}>
      <div className="flex flex-col gap-4">
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-start w-full">
            <div className="flex items-center">
              {scenario.icon}
              <CardTitle className="ml-2">{scenario.title}</CardTitle>
            </div>
            <Badge
              className={`${
                scenario.lengthMinutes <= 5
                  ? "bg-yellow-500/80 text-white"
                  : scenario.lengthMinutes <= 10
                  ? "bg-orange-500/80 text-white"
                  : "bg-red-500/80 text-white"
              } text-shadow-black text-sm text-shadow-xs/50`}
            >
              {scenario.lengthMinutes} min
            </Badge>
          </div>
          <CardDescription>{scenario.description}</CardDescription>
        </CardHeader>
        {isUserLoggedIn && (
          <CardContent>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">{t("progress")}</span>
              <span className="text-sm font-medium">{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} className="w-full" />
          </CardContent>
        )}
      </div>
      <CardFooter>
        <Button className="w-full" asChild>
          <Link href={isUserLoggedIn ? `/scenarios/${scenario.id}` : "/login"}>
            {!isUserLoggedIn || progressPercent === 0
              ? t("scenario-actions.start")
              : progressPercent === 100
              ? t("scenario-actions.review")
              : t("scenario-actions.continue")}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
