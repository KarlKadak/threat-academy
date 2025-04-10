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
import { Mail, WormIcon, Wifi, Lock } from "lucide-react";
import { currentUser } from "@clerk/nextjs/server";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FC } from "react";

type Scenario = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  difficulty: "easy" | "medium" | "hard";
  progress: number;
};

const getScenarios = async (): Promise<Scenario[]> => {
  const t = await getTranslations("scenarios-page");
  return [
    {
      id: "phishing-frenzy",
      title: t("scenarios.phishing-frenzy.title"),
      description: t("scenarios.phishing-frenzy.description"),
      icon: <Mail className="w-8 h-8" />,
      difficulty: "easy",
      progress: 0,
    },
    {
      id: "malware-mayhem",
      title: t("scenarios.malware-mayhem.title"),
      description: t("scenarios.malware-mayhem.description"),
      icon: <WormIcon className="w-8 h-8" />,
      difficulty: "medium",
      progress: 30,
    },
    {
      id: "wifi-woes",
      title: t("scenarios.wifi-woes.title"),
      description: t("scenarios.wifi-woes.description"),
      icon: <Wifi className="w-8 h-8" />,
      difficulty: "hard",
      progress: 70,
    },
    {
      id: "password-perils",
      title: t("scenarios.password-perils.title"),
      description: t("scenarios.password-perils.description"),
      icon: <Lock className="w-8 h-8" />,
      difficulty: "easy",
      progress: 100,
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
  const scenarios = await getScenarios();

  return (
    <div className="flex flex-col p-8">
      <main className="flex-grow container mx-auto">
        <h1 className="text-3xl font-bold mb-6">{t("title")}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              isUserLoggedIn={!!user}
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
};

const ScenarioCard: FC<ScenarioCardProps> = async ({
  scenario,
  isUserLoggedIn,
}) => {
  const t = await getTranslations("scenarios-page");
  return (
    <Card className="flex flex-col justify-between">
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
              <span className="text-sm font-medium">{scenario.progress}%</span>
            </div>
            <Progress value={scenario.progress} className="w-full" />
          </CardContent>
        )}
      </div>
      <CardFooter>
        <Button className="w-full" asChild>
          <Link href={isUserLoggedIn ? `/scenarios/${scenario.id}` : "/login"}>
            {!isUserLoggedIn || scenario.progress === 0
              ? t("scenario-actions.start")
              : scenario.progress === 100
              ? t("scenario-actions.review")
              : t("scenario-actions.continue")}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
