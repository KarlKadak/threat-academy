"use client";

import { FC, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTranslations } from "next-intl";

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

const accountChallenges: AccountChallenge[] = [
  {
    id: "banking",
    accountType: "Banking Account",
    description:
      "Create a highly secure password for your online banking account. This password protects your financial information and should be very strong.",
    requirements: standardPasswordRequirements,
  },
  {
    id: "email",
    accountType: "Email Account",
    description:
      "Create a password for your email account. This is a critical account as it's often used for password recovery of other accounts.",
    requirements: standardPasswordRequirements,
  },
  {
    id: "social",
    accountType: "Social Media Account",
    description:
      "Create a password for your social media accounts. While these might seem less important, compromised social media can lead to identity theft or embarrassment.",
    requirements: standardPasswordRequirements,
  },
  {
    id: "work",
    accountType: "Work Account",
    description:
      "Create a password for your work account. This password protects sensitive company information and should be very secure.",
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
const evaluatePassword = (password: string, challenge: AccountChallenge) => {
  const { requirements } = challenge;
  const details: string[] = [];
  const requirementsMet: string[] = [];
  let passwordScore = 0;

  // Length check
  if (password.length < requirements.minLength) {
    details.push(
      `Password is too short. Needs at least ${requirements.minLength} characters.`
    );
  } else {
    passwordScore += 10;
    requirementsMet.push(
      `Length: ${password.length} characters (min: ${requirements.minLength})`
    );
    details.push(
      `✓ Length requirement met (${requirements.minLength}+ characters)`
    );
  }

  // Number check
  if (requirements.requiresNumbers) {
    if (!/\d/.test(password)) {
      details.push("Password should contain at least one number.");
    } else {
      passwordScore += 10;
      requirementsMet.push("Contains numbers");
      details.push("✓ Contains numbers");
    }
  }

  // Special character check
  if (requirements.requiresSpecialChars) {
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password)) {
      details.push("Password should contain at least one special character.");
    } else {
      passwordScore += 15;
      requirementsMet.push("Contains special characters");
      details.push("✓ Contains special characters");
    }
  }

  // Uppercase check
  if (requirements.requiresUppercase) {
    if (!/[A-Z]/.test(password)) {
      details.push("Password should contain at least one uppercase letter.");
    } else {
      passwordScore += 10;
      requirementsMet.push("Contains uppercase letters");
      details.push("✓ Contains uppercase letters");
    }
  }

  // Lowercase check
  if (requirements.requiresLowercase) {
    if (!/[a-z]/.test(password)) {
      details.push("Password should contain at least one lowercase letter.");
    } else {
      passwordScore += 5;
      requirementsMet.push("Contains lowercase letters");
      details.push("✓ Contains lowercase letters");
    }
  }

  // Additional bonus points for extra length
  if (password.length > requirements.minLength + 4) {
    passwordScore += 10;
    requirementsMet.push(
      `Extra length bonus: +${
        password.length - requirements.minLength
      } characters`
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
    details.push("Password contains common patterns that are easy to guess.");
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
  score: number
): { strength: number; message: string } => {
  const maxPossiblePoints = 60;
  const strengthPercent = Math.max(
    0,
    Math.min(100, (Math.max(0, score) / maxPossiblePoints) * 100)
  );

  let message;
  if (strengthPercent <= 25) message = "Very Weak";
  else if (strengthPercent <= 50) message = "Weak";
  else if (strengthPercent <= 75) message = "Moderate";
  else if (strengthPercent <= 90) message = "Strong";
  else message = "Very Strong";

  return { strength: strengthPercent, message };
};

type PasswordPerilsGameEngineProps = {
  initialGameState?: PasswordPerilsGameState;
  onGameStateChange?: (gameState: PasswordPerilsGameState) => void;
};

export const PasswordPerilsGameEngine: FC<PasswordPerilsGameEngineProps> = ({
  initialGameState,
  onGameStateChange,
}) => {
  const t = useTranslations("password-perils");

  const [gameState, setGameState] = useState<PasswordPerilsGameState>(
    initialGameState ?? defaultGameState
  );

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const currentChallenge = accountChallenges[gameState.currentStage];

  // Run callback when game state changes
  useEffect(() => {
    onGameStateChange?.(gameState);
  }, [gameState, onGameStateChange]);

  // Submit the password for the current challenge
  const submitPassword = () => {
    if (!currentPassword) return;

    setGameState((prev) => {
      const updatedPasswords = {
        ...prev.userPasswords,
        [currentChallenge.id]: currentPassword,
      };

      setCurrentPassword("");

      const isLastStage = prev.currentStage === accountChallenges.length - 1;

      return {
        ...prev,
        userPasswords: updatedPasswords,
        currentStage: isLastStage ? prev.currentStage : prev.currentStage + 1,
        complete: isLastStage,
      };
    });
  };

  useEffect(() => {
    if (gameState.complete) {
      // Evaluate all passwords and calculate the final score.
      const updatedFeedbacks: PasswordPerilsGameState["feedbacks"] = {};
      let totalScore = 0;

      // Initial password evaluation
      accountChallenges.forEach((challenge) => {
        const password = gameState.userPasswords[challenge.id];
        if (password) {
          const evaluation = evaluatePassword(password, challenge);
          updatedFeedbacks[challenge.id] = {
            ...evaluation,
            ...calculateStrength(evaluation.score), // Calculate initial strength
          };
          totalScore += evaluation.score;
        }
      });

      // Check for password reuse and apply penalties.
      const passwordGroups: Record<string, string[]> = {};

      Object.entries(gameState.userPasswords).forEach(
        ([accountId, password]) => {
          if (!passwordGroups[password]) {
            passwordGroups[password] = [];
          }
          passwordGroups[password].push(accountId);
        }
      );

      const reusedPasswordGroups = Object.entries(passwordGroups)
        .filter(([_, accounts]) => accounts.length > 1)
        .map(([password, accounts]) => ({ password, accounts }));

      const penaltyPoints = -30;

      reusedPasswordGroups.forEach((group) => {
        group.accounts.forEach((accountId) => {
          const feedback = updatedFeedbacks[accountId];
          if (feedback) {
            // Find the other accounts in this group
            const otherAccounts = group.accounts
              .filter((id) => id !== accountId)
              .map((id) => {
                const account = accountChallenges.find((c) => c.id === id);
                return account ? account.accountType : "Unknown Account";
              })
              .join(", ");

            feedback.score += penaltyPoints;

            // Add explanation to details
            feedback.details.push(
              `SECURITY RISK: Password reused with ${otherAccounts} (${penaltyPoints} points)`
            );

            // Recalculate strength based on the new score
            const { strength, message } = calculateStrength(feedback.score);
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

      setGameState((prev) => ({
        ...prev,
        feedbacks: updatedFeedbacks,
        score: Math.max(0, totalScore), // Ensure final score is not negative
      }));
    }
  }, [gameState.complete]);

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
              Password Security Results
            </h2>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xl">Final Score:</span>
                <span className="text-xl font-bold">
                  {gameState.score} points
                </span>
              </div>
              <Progress value={scorePercentage} className="h-2" />
              <p className="text-sm mt-1 text-right">
                {scorePercentage < 40
                  ? "Try harder next time!"
                  : scorePercentage < 70
                  ? "Good effort!"
                  : "Excellent work!"}
              </p>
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
                          <span>Password:</span>
                          <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-xs underline cursor-pointer"
                          >
                            {showPassword ? "Hide" : "Show"}
                          </button>
                        </div>
                        <div className="font-mono bg-gray-100 dark:bg-gray-800 p-2 rounded text-center overflow-x-auto whitespace-nowrap">
                          <div className="inline-block min-w-0">
                            {showPassword
                              ? gameState.userPasswords[challenge.id] || "None"
                              : gameState.userPasswords[challenge.id]?.replace(
                                  /./g,
                                  "•"
                                ) || "None"}
                          </div>
                        </div>
                      </div>

                      {feedback && (
                        <>
                          <div className="mb-3">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm">Strength:</span>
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
                                  Improvements:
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

            <div className="mt-6 flex justify-center">
              <Button onClick={restartGame} className="px-8">
                Play Again
              </Button>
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
                  Challenge {gameState.currentStage + 1} of{" "}
                  {accountChallenges.length}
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
                Create a password:
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="Enter password here"
                />
                <Button
                  variant="outline"
                  onClick={() => setShowPassword(!showPassword)}
                  className="whitespace-nowrap"
                >
                  {showPassword ? "Hide" : "Show"}
                </Button>
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={goToPrevious}
                disabled={gameState.currentStage === 0}
              >
                Back
              </Button>
              <Button onClick={submitPassword} disabled={gameState.complete}>
                {gameState.complete ? "Complete" : "Submit Password"}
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
