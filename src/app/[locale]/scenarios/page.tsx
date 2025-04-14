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
import {
  passwordPerilsGameProgressMax,
  passwordPerilsIntroSlides,
} from "@/gameContent/passwordPerils/passwordPerilsConstants";
import {
  phishingFrenzyGameProgressMax,
  phishingFrenzyIntroSlides,
} from "@/gameContent/phishingFrenzy/phishingFrenzyConstants";
import {
  malwareMayhemGameProgressMax,
  malwareMayhemIntroSlides,
} from "@/gameContent/malwareMayhem/malwareMayhemConstants";

type Scenario = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  difficulty: "easy" | "medium" | "hard";
  progress: number;
  maxProgress: number;
};

const getScenarios = async (
  gameStates: GameStateSelectResult[]
): Promise<Scenario[]> => {
  const t = await getTranslations("scenarios-page");
  return [
    {
      id: "phishing-frenzy",
      title: t("scenarios.PHISHING_FRENZY.title"),
      description: t("scenarios.PHISHING_FRENZY.description"),
      icon: <Mail className="w-8 h-8" />,
      difficulty: "easy",
      progress:
        gameStates.find((gameState) => gameState.game === "PHISHING_FRENZY")
          ?.currentProgress ?? 0,
      maxProgress:
        phishingFrenzyIntroSlides.length + phishingFrenzyGameProgressMax - 1,
    },
    {
      id: "malware-mayhem",
      title: t("scenarios.malware-mayhem.title"),
      description: t("scenarios.malware-mayhem.description"),
      icon: <WormIcon className="w-8 h-8" />,
      difficulty: "medium",
      progress:
        gameStates.find((gameState) => gameState.game === "MALWARE_MAYHEM")
          ?.currentProgress ?? 0,
      maxProgress:
        malwareMayhemIntroSlides.length + malwareMayhemGameProgressMax,
    },
    {
      id: "password-perils",
      title: t("scenarios.PASSWORD_PERILS.title"),
      description: t("scenarios.PASSWORD_PERILS.description"),
      icon: <Lock className="w-8 h-8" />,
      difficulty: "easy",
      progress:
        gameStates.find((gameState) => gameState.game === "PASSWORD_PERILS")
          ?.currentProgress ?? 0,
      maxProgress:
        passwordPerilsIntroSlides.length + passwordPerilsGameProgressMax - 1,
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
          {scenarios.map((scenario, index) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              isUserLoggedIn={!!user}
              className={
                index === scenarios.length - 1 && scenarios.length % 2 !== 0
                  ? "md:col-span-2 md:w-1/2 md:mx-auto"
                  : ""
              }
            />
          ))}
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
  const progressPercent = Math.round(
    (scenario.progress / scenario.maxProgress) * 100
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
                scenario.difficulty === "easy"
                  ? "bg-yellow-500/80 text-white"
                  : scenario.difficulty === "medium"
                  ? "bg-orange-500/80 text-white"
                  : "bg-red-500/80 text-white"
              } text-shadow-black text-sm text-shadow-xs/50`}
            >
              {t(`difficulty.${scenario.difficulty}`)}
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
            <Progress
              value={Math.round(
                (scenario.progress / scenario.maxProgress) * 100
              )}
              className="w-full"
            />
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
