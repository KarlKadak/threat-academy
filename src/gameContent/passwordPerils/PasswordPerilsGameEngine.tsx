"use client";

import { FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTranslations } from "next-intl";
import { updateGameStateAction } from "@/actions/dataActions";
import { passwordPerilsIntroSlides } from "./passwordPerilsConstants";
import { notifyBadge, notifyHighScore } from "@/components/notify";
import { useRouter } from "@/i18n/navigation";

type PasswordRequirements = {
  minLength: number;
  requiresNumbers: boolean;
  requiresSpecialChars: boolean;
  requiresUppercase: boolean;
  requiresLowercase: boolean;
};

type AccountChallenge = {
  id: string;
  accountType: string;
  description: string;
  requirements: PasswordRequirements;
};

export type PasswordPerilsGameState = {
  currentStage: number;
  complete: boolean;
  score: number;
  userPasswords: Record<string, string>;
  feedbacks: Record<
    string,
    {
      strength: number;
      message: string;
      details: string[];
      score: number;
      requirementsMet: string[];
    }
  >;
};

const standardPasswordRequirements = {
  minLength: 12,
  requiresNumbers: true,
  requiresSpecialChars: true,
  requiresUppercase: true,
  requiresLowercase: true,
};

const createAccountChallenges = (
  t: ReturnType<typeof useTranslations>
): AccountChallenge[] => [
  {
    id: "banking",
    accountType: t("game.accounts.banking.type"),
    description: t("game.accounts.banking.description"),
    requirements: standardPasswordRequirements,
  },
  {
    id: "email",
    accountType: t("game.accounts.email.type"),
    description: t("game.accounts.email.description"),
    requirements: standardPasswordRequirements,
  },
  {
    id: "social",
    accountType: t("game.accounts.social.type"),
    description: t("game.accounts.social.description"),
    requirements: standardPasswordRequirements,
  },
  {
    id: "work",
    accountType: t("game.accounts.work.type"),
    description: t("game.accounts.work.description"),
    requirements: standardPasswordRequirements,
  },
];

const defaultGameState: PasswordPerilsGameState = {
  currentStage: 0,
  complete: false,
  score: 0,
  userPasswords: {},
  feedbacks: {},
};

// Check password requirements and calculate points
const evaluatePassword = (
  password: string,
  challenge: AccountChallenge,
  t: ReturnType<typeof useTranslations>
) => {
  const { requirements } = challenge;
  const details: string[] = [];
  const requirementsMet: string[] = [];
  let passwordScore = 0;

  // Length check
  if (password.length < requirements.minLength) {
    details.push(
      t("game.password-feedback.length-short", {
        minLength: requirements.minLength,
      })
    );
  } else {
    passwordScore += 10;
    requirementsMet.push(
      t("game.password-feedback.length-requirement", {
        length: password.length,
        minLength: requirements.minLength,
      })
    );
    details.push(
      t("game.password-feedback.length-met", {
        minLength: requirements.minLength,
      })
    );
  }

  // Number check
  if (requirements.requiresNumbers) {
    if (!/\d/.test(password)) {
      details.push(t("game.password-feedback.needs-numbers"));
    } else {
      passwordScore += 10;
      requirementsMet.push(t("game.password-feedback.contains-numbers"));
      details.push(t("game.password-feedback.has-numbers"));
    }
  }

  // Special character check
  if (requirements.requiresSpecialChars) {
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password)) {
      details.push(t("game.password-feedback.needs-special"));
    } else {
      passwordScore += 15;
      requirementsMet.push(t("game.password-feedback.contains-special"));
      details.push(t("game.password-feedback.has-special"));
    }
  }

  // Uppercase check
  if (requirements.requiresUppercase) {
    if (!/[A-Z]/.test(password)) {
      details.push(t("game.password-feedback.needs-uppercase"));
    } else {
      passwordScore += 10;
      requirementsMet.push(t("game.password-feedback.contains-uppercase"));
      details.push(t("game.password-feedback.has-uppercase"));
    }
  }

  // Lowercase check
  if (requirements.requiresLowercase) {
    if (!/[a-z]/.test(password)) {
      details.push(t("game.password-feedback.needs-lowercase"));
    } else {
      passwordScore += 5;
      requirementsMet.push(t("game.password-feedback.contains-lowercase"));
      details.push(t("game.password-feedback.has-lowercase"));
    }
  }

  // Additional bonus points for extra length
  if (password.length > requirements.minLength + 4) {
    passwordScore += 10;
    requirementsMet.push(
      t("game.password-feedback.extra-length", {
        extra: password.length - requirements.minLength,
      })
    );
  }

  // Penalty for common patterns
  if (
    // Common numeric sequences and keyboard patterns
    /123|321|1234|12345|654321|0123|9876|abc|xyz|qwerty|asdf|zxcv|wasd/i.test(
      password
    ) ||
    // Common English passwords
    /password|passw0rd|p@ssw0rd|admin|root|login|welcome|letmein|trustno1|monkey|dragon|master|football|baseball|princess|superman|batman|test|guest|default|admin123|123admin|1q2w3e/i.test(
      password
    ) ||
    // Estonian-specific common words and patterns
    /parool|kasutaja|tere|tervist|teretulemast|eesti|tallinn|tartu|kool|töö/i.test(
      password
    ) ||
    // Estonian national ID patterns (avoiding actual format but catching simple variations)
    /isikukood|[34][0-9]{10}$|id[0-9]{6,}/i.test(password) ||
    // Common months, seasons, and years
    /january|february|march|april|may|june|july|august|september|october|november|december/i.test(
      password
    ) ||
    /jaanuar|veebruar|märts|aprill|mai|juuni|juuli|august|september|oktoober|november|detsember/i.test(
      password
    ) ||
    /spring|summer|autumn|winter|fall|christmas|kevad|suvi|sügis|talv|jõulud/i.test(
      password
    ) ||
    /[12][0-9]{3}$/i.test(password) // Years like 1990, 2023, etc.
  ) {
    details.push(t("game.password-feedback.common-pattern"));
    passwordScore -= 15;
  }

  return {
    details,
    requirementsMet,
    score: Math.max(0, passwordScore),
  };
};

// Function to calculate strength percentage and message
const calculateStrength = (
  score: number,
  t: ReturnType<typeof useTranslations>
): { strength: number; message: string } => {
  const maxPossiblePoints = 60;
  const strengthPercent = Math.max(
    0,
    Math.min(100, (Math.max(0, score) / maxPossiblePoints) * 100)
  );

  let message;
  if (strengthPercent <= 25) message = t("game.password-strength.very-weak");
  else if (strengthPercent <= 50) message = t("game.password-strength.weak");
  else if (strengthPercent <= 75)
    message = t("game.password-strength.moderate");
  else if (strengthPercent <= 90) message = t("game.password-strength.strong");
  else message = t("game.password-strength.very-strong");

  return { strength: strengthPercent, message };
};

type PasswordPerilsGameEngineProps = {
  initialGameState?: PasswordPerilsGameState;
};

export const PasswordPerilsGameEngine: FC<PasswordPerilsGameEngineProps> = ({
  initialGameState,
}) => {
  const router = useRouter();
  const t = useTranslations("PASSWORD_PERILS");
  const tNotifications = useTranslations("notifications");

  const [gameState, setGameState] = useState<PasswordPerilsGameState>(
    initialGameState ?? defaultGameState
  );

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const accountChallenges = createAccountChallenges(t);
  const currentChallenge = accountChallenges[gameState.currentStage];

  // Submit the password for the current challenge
  const submitPassword = async () => {
    if (!currentPassword) return;

    const updatedPasswords = {
      ...gameState.userPasswords,
      [currentChallenge.id]: currentPassword,
    };

    setCurrentPassword("");

    const isLastStage = gameState.currentStage === accountChallenges.length - 1;

    const newState = {
      ...gameState,
      userPasswords: updatedPasswords,
      currentStage: isLastStage
        ? gameState.currentStage
        : gameState.currentStage + 1,
      complete: isLastStage,
    };

    if (newState.complete) {
      // Evaluate all passwords and calculate the final score.
      const updatedFeedbacks: PasswordPerilsGameState["feedbacks"] = {};
      let totalScore = 0;

      // Initial password evaluation
      accountChallenges.forEach((challenge) => {
        const password = newState.userPasswords[challenge.id];
        if (password) {
          const evaluation = evaluatePassword(password, challenge, t);
          updatedFeedbacks[challenge.id] = {
            ...evaluation,
            ...calculateStrength(evaluation.score, t), // Calculate initial strength
          };
          totalScore += evaluation.score;
        }
      });

      // Check for password reuse and apply penalties.
      const passwordGroups: Record<string, string[]> = {};

      Object.entries(newState.userPasswords).forEach(
        ([accountId, password]) => {
          if (!passwordGroups[password]) {
            passwordGroups[password] = [];
          }
          passwordGroups[password].push(accountId);
        }
      );

      const reusedPasswordGroups = Object.entries(passwordGroups)
        .filter(([, accounts]) => accounts.length > 1)
        .map(([password, accounts]) => ({ password, accounts }));

      const penaltyPoints = -30;

      // Only apply penalties to passwords that are actually reused
      reusedPasswordGroups.forEach((group) => {
        group.accounts.forEach((accountId) => {
          const feedback = updatedFeedbacks[accountId];
          if (feedback) {
            // Find the other accounts in this group
            const otherAccounts = group.accounts
              .filter((id) => id !== accountId)
              .map((id) => {
                const account = accountChallenges.find((c) => c.id === id);
                return account
                  ? account.accountType
                  : t("game.password-feedback.unknown-account");
              })
              .join(", ");

            feedback.score += penaltyPoints;

            // Add explanation to details
            feedback.details.push(
              t("game.password-feedback.reuse-warning", {
                accounts: otherAccounts,
                points: penaltyPoints,
              })
            );

            // Recalculate strength based on the new score
            const { strength, message } = calculateStrength(feedback.score, t);
            feedback.strength = strength;
            feedback.message = message;

            updatedFeedbacks[accountId] = { ...feedback }; // Make sure to update feedback
          }
        });
      });

      // Recalculate total score after penalties and ensure it's not below zero
      totalScore = Object.values(updatedFeedbacks).reduce(
        (acc, feedback) => acc + feedback.score,
        0
      );

      newState.feedbacks = updatedFeedbacks;
      newState.score = Math.max(0, totalScore);
    }

    setGameState(newState);

    const updateResult = await updateGameStateAction(
      "PASSWORD_PERILS",
      newState,
      isLastStage
        ? passwordPerilsIntroSlides.length + newState.currentStage + 1
        : passwordPerilsIntroSlides.length + newState.currentStage,
      newState.complete ? newState.score : undefined
    );

    if (updateResult.achievedHighScore) {
      notifyHighScore(tNotifications, router);
    }
    if (updateResult.achievedBadge) {
      notifyBadge("PASSWORD_PERILS", tNotifications, router);
    }
  };

  // Go back to previous challenge
  const goToPrevious = () => {
    if (gameState.currentStage > 0) {
      setGameState((prev) => ({
        ...prev,
        currentStage: prev.currentStage - 1,
      }));
      setCurrentPassword(
        gameState.userPasswords[
          accountChallenges[gameState.currentStage - 1].id
        ] || ""
      );
    }
  };

  // Restart the game
  const restartGame = () => {
    setGameState(defaultGameState);
    setCurrentPassword("");
  };

  // Function to render the results screen
  const renderResults = () => {
    const maxPossibleScore = 240;
    const scorePercentage = (gameState.score / maxPossibleScore) * 100;

    return (
      <div className="w-full max-w-3xl">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">
              {t("game.results.title")}
            </h2>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xl">{t("game.results.final-score")}</span>
                <span className="text-xl font-bold">
                  {gameState.score} {t("game.results.points")}
                </span>
              </div>
              <Progress value={scorePercentage} className="h-2" />
              <p className="text-sm mt-1 text-right">
                {scorePercentage < 40
                  ? t("game.results.feedback-low")
                  : scorePercentage < 70
                  ? t("game.results.feedback-medium")
                  : t("game.results.feedback-high")}
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              <Button onClick={restartGame} className="px-8">
                {t("game.results.play-again")}
              </Button>
            </div>

            <div className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accountChallenges.map((challenge) => {
                  const feedback = gameState.feedbacks[challenge.id];
                  return (
                    <div
                      key={challenge.id}
                      className="p-4 border rounded shadow-sm flex flex-col h-full"
                    >
                      <div className="flex justify-between items-center border-b pb-2 mb-3">
                        <h3 className="font-bold text-lg">
                          {challenge.accountType}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-medium ${
                              (feedback?.score || 0) < 30
                                ? "text-red-500"
                                : (feedback?.score || 0) < 50
                                ? "text-yellow-500"
                                : "text-green-500"
                            }`}
                          >
                            {feedback?.score || 0} points
                          </span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="flex justify-between mb-1">
                          <span>{t("game.results.password")}</span>
                          <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-xs underline cursor-pointer"
                          >
                            {showPassword
                              ? t("game.challenge.hide")
                              : t("game.challenge.show")}
                          </button>
                        </div>
                        <div className="font-mono bg-gray-100 dark:bg-gray-800 p-2 rounded text-center overflow-x-auto whitespace-nowrap">
                          <div className="inline-block min-w-0">
                            {showPassword
                              ? gameState.userPasswords[challenge.id] ||
                                t("game.results.none")
                              : gameState.userPasswords[challenge.id]?.replace(
                                  /./g,
                                  "•"
                                ) || t("game.results.none")}
                          </div>
                        </div>
                      </div>

                      {feedback && (
                        <>
                          <div className="mb-3">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm">
                                {t("game.results.strength")}
                              </span>
                              <span className="text-sm font-medium">
                                {feedback.message}
                              </span>
                            </div>
                            <Progress
                              value={feedback.strength}
                              className="h-2"
                            />
                          </div>

                          <div className="mt-4">
                            <ul className="text-xs space-y-1 list-disc list-inside">
                              {feedback.requirementsMet.map((req, idx) => (
                                <li
                                  key={idx}
                                  className={
                                    req.includes("SECURITY RISK") ||
                                    req.includes("PENALTY")
                                      ? "text-red-500"
                                      : ""
                                  }
                                >
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Display improvement suggestions only if they exist */}
                          {feedback.details &&
                            feedback.details.some(
                              (detail) => !detail.startsWith("✓")
                            ) && (
                              <div className="mt-4">
                                <h4 className="text-sm font-medium mb-2">
                                  {t("game.results.improvements")}
                                </h4>
                                <ul className="text-xs space-y-1 list-disc list-inside">
                                  {feedback.details
                                    .filter((detail) => !detail.startsWith("✓"))
                                    .map((req, idx) => (
                                      <li key={idx} className="text-red-500">
                                        {req}
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render current challenge
  const renderChallenge = () => {
    return (
      <div className="w-full max-w-lg">
        <Card>
          <CardContent className="p-6">
            <div className="mb-4">
              <div className="mb-2">
                <span>
                  {t("game.challenge.title", {
                    current: gameState.currentStage + 1,
                    total: accountChallenges.length,
                  })}
                </span>
              </div>
              <Progress
                value={
                  (gameState.currentStage / accountChallenges.length) * 100
                }
                className="h-2"
              />
            </div>

            <h2 className="text-xl font-bold mb-2">
              {currentChallenge.accountType}
            </h2>
            <p className="mb-4 text-sm">{currentChallenge.description}</p>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-1">
                {t("game.challenge.create-password")}
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder={t("game.challenge.password-placeholder")}
                />
                <Button
                  variant="outline"
                  onClick={() => setShowPassword(!showPassword)}
                  className="whitespace-nowrap"
                >
                  {showPassword
                    ? t("game.challenge.hide")
                    : t("game.challenge.show")}
                </Button>
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={goToPrevious}
                disabled={gameState.currentStage === 0}
              >
                {t("game.challenge.back")}
              </Button>
              <Button onClick={submitPassword} disabled={gameState.complete}>
                {gameState.complete
                  ? t("game.challenge.complete")
                  : t("game.challenge.submit")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {gameState.complete ? renderResults() : renderChallenge()}
    </div>
  );
};
