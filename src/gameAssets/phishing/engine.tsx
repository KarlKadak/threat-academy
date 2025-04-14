"use client";

import { FC, useState, ReactNode, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTranslations } from "next-intl";
import { updateGameStateAction } from "@/actions/dataActions";
import { phishingFrenzyIntroSlides } from "./constants";
import { notifyBadge, notifyHighScore } from "@/components/notify";
import { useRouter } from "@/i18n/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { shuffle } from "@/lib/utils";
import { GameEnginePropsBase } from "@/types/game";

// Game state types
type GameStage = "email" | "quiz" | "results";

// Email templates for the game
type EmailTemplate = {
  id: string;
  subject: string;
  sender: string;
  content: string;
  isPhishing: boolean;
  relatedLinks?: string[];
  phishingIndicators?: string[];
  legitimateIndicators?: string[];
  phishingType?: string;
};

// The complete collection of email challenges for the game
const allEmailChallenges: EmailTemplate[] = [
  {
    id: "bank-update",
    subject: "subject-bank-update",
    sender: "sender-bank-update",
    content: "content-bank-update",
    isPhishing: true,
    relatedLinks: ["bankupdate.com/verify?id=24531"],
    phishingIndicators: [
      "generic-greeting",
      "urgent-action",
      "suspicious-link",
      "threatening-language",
    ],
    phishingType: "financial",
  },
  {
    id: "colleague-share",
    subject: "subject-colleague-share",
    sender: "sender-colleague-share",
    content: "content-colleague-share",
    isPhishing: false,
    legitimateIndicators: [
      "personal-greeting",
      "expected-context",
      "valid-sender",
      "no-urgent-request",
    ],
  },
  {
    id: "prize-winner",
    subject: "subject-prize-winner",
    sender: "sender-prize-winner",
    content: "content-prize-winner",
    isPhishing: true,
    phishingIndicators: [
      "unexpected-reward",
      "too-good-true",
      "suspicious-sender",
      "asking-personal-info",
    ],
    phishingType: "scam",
  },
  {
    id: "it-support",
    subject: "subject-it-support",
    sender: "sender-it-support",
    content: "content-it-support",
    isPhishing: true,
    relatedLinks: ["password.xyz/reset"],
    phishingIndicators: [
      "credential-request",
      "suspicious-sender",
      "generic-greeting",
      "urgent-action",
    ],
    phishingType: "credential-theft",
  },
  {
    id: "shipping-update",
    subject: "subject-shipping-update",
    sender: "sender-shipping-update",
    content: "content-shipping-update",
    isPhishing: false,
    relatedLinks: ["amazon.com/track?id=41432"],
    legitimateIndicators: [
      "order-number",
      "expected-context",
      "no-personal-info-request",
      "contactable-sender",
    ],
  },
  {
    id: "ceo-request",
    subject: "subject-ceo-request",
    sender: "sender-ceo-request",
    content: "content-ceo-request",
    isPhishing: true,
    phishingIndicators: ["unusual-request", "urgent-action"],
    phishingType: "whaling",
  },
  {
    id: "subscription-renewal",
    subject: "subject-subscription-renewal",
    sender: "sender-subscription-renewal",
    content: "content-subscription-renewal",
    isPhishing: false,
    legitimateIndicators: [
      "personal-greeting",
      "account-details",
      "expected-context",
      "clear-next-steps",
    ],
  },
  {
    id: "cloud-storage",
    subject: "subject-cloud-storage",
    sender: "sender-cloud-storage",
    content: "content-cloud-storage",
    isPhishing: true,
    relatedLinks: ["googledrive.service-alert.com/download/file?id=45"],
    phishingIndicators: [
      "suspicious-attachment",
      "generic-greeting",
      "typos-grammar-errors",
      "suspicious-sender",
    ],
    phishingType: "malware",
  },
  {
    id: "invoice-payment",
    subject: "subject-invoice-payment",
    sender: "sender-invoice-payment",
    content: "content-invoice-payment",
    isPhishing: true,
    relatedLinks: ["invoicepayment.com/verify"],
    phishingIndicators: [
      "suspicious-attachment",
      "urgent-action",
      "threatening-language",
      "suspicious-sender",
    ],
    phishingType: "financial",
  },
  {
    id: "job-offer",
    subject: "subject-job-offer",
    sender: "sender-job-offer",
    content: "content-job-offer",
    isPhishing: true,
    phishingIndicators: [
      "too-good-true",
      "asking-personal-info",
      "suspicious-sender",
      "typos-grammar-errors",
    ],
    phishingType: "scam",
  },
  {
    id: "tech-newsletter",
    subject: "subject-tech-newsletter",
    sender: "sender-tech-newsletter",
    content: "content-tech-newsletter",
    isPhishing: false,
    relatedLinks: ["tech-news.net/unsubscribe?ref=9854"],
    legitimateIndicators: [
      "expected-context",
      "no-urgent-request",
      "no-personal-info-request",
    ],
  },
  {
    id: "password-reset",
    subject: "subject-password-reset",
    sender: "sender-password-reset",
    content: "content-password-reset",
    isPhishing: true,
    relatedLinks: ["microsoft-support.com/download"],
    phishingIndicators: [
      "suspicious-sender",
      "generic-greeting",
      "urgent-action",
      "suspicious-link",
    ],
    phishingType: "credential-theft",
  },
  {
    id: "calendar-invite",
    subject: "subject-calendar-invite",
    sender: "sender-calendar-invite",
    content: "content-calendar-invite",
    isPhishing: false,
    legitimateIndicators: [
      "expected-context",
      "personal-greeting",
      "valid-sender",
      "clear-next-steps",
    ],
  },
  {
    id: "tax-refund",
    subject: "subject-tax-refund",
    sender: "sender-tax-refund",
    content: "content-tax-refund",
    isPhishing: true,
    relatedLinks: ["tax-refund.com/verify"],
    phishingIndicators: [
      "suspicious-sender",
      "urgent-action",
      "asking-personal-info",
      "suspicious-link",
    ],
    phishingType: "financial",
  },
  {
    id: "social-connection",
    subject: "subject-social-connection",
    sender: "sender-social-connection",
    content: "content-social-connection",
    isPhishing: false,
    relatedLinks: [
      "linkedin.com/invitations?id=563&action=confirm",
      "linkedin.com/profiles?id=85913",
    ],
    legitimateIndicators: [
      "expected-context",
      "valid-sender",
      "no-urgent-request",
      "no-personal-info-request",
    ],
  },
  {
    id: "security-alert",
    subject: "subject-security-alert",
    sender: "sender-security-alert",
    content: "content-security-alert",
    isPhishing: false,
    relatedLinks: ["google.com/account/security"],
    legitimateIndicators: [
      "expected-context",
      "valid-sender",
      "clear-next-steps",
      "contactable-sender",
    ],
  },
];

// Function to get a random selection of emails with balanced phishing/legitimate distribution
const getRandomEmailChallenges = (count: number = 8): EmailTemplate[] => {
  // Separate emails by type
  const phishingEmails = allEmailChallenges.filter((email) => email.isPhishing);
  const legitimateEmails = allEmailChallenges.filter(
    (email) => !email.isPhishing
  );

  // Shuffle both arrays
  const shuffledPhishing = shuffle(phishingEmails);
  const shuffledLegitimate = shuffle(legitimateEmails);

  // Determine how many of each to include
  const phishingCount = Math.floor(count / 2); // Half phishing
  const legitimateCount = count - phishingCount; // Half legitimate

  // Take the required number from each category
  const selectedPhishing = shuffledPhishing.slice(0, phishingCount);
  const selectedLegitimate = shuffledLegitimate.slice(0, legitimateCount);

  // Combine and shuffle again for random order
  return shuffle([...selectedPhishing, ...selectedLegitimate]);
};

// Quiz questions for strategy sessions
type QuizQuestion = {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
};

// The quiz questions for strategy sessions
const allQuizQuestions: QuizQuestion[] = [
  {
    id: "question-1",
    question: "quiz-question-1",
    options: [
      { id: "q1-a", text: "quiz-q1-option-a" },
      { id: "q1-b", text: "quiz-q1-option-b" },
      { id: "q1-c", text: "quiz-q1-option-c" },
      { id: "q1-d", text: "quiz-q1-option-d" },
    ],
    correctAnswer: "q1-c",
    explanation: "quiz-q1-explanation",
  },
  {
    id: "question-2",
    question: "quiz-question-2",
    options: [
      { id: "q2-a", text: "quiz-q2-option-a" },
      { id: "q2-b", text: "quiz-q2-option-b" },
      { id: "q2-c", text: "quiz-q2-option-c" },
      { id: "q2-d", text: "quiz-q2-option-d" },
    ],
    correctAnswer: "q2-b",
    explanation: "quiz-q2-explanation",
  },
  {
    id: "question-3",
    question: "quiz-question-3",
    options: [
      { id: "q3-a", text: "quiz-q3-option-a" },
      { id: "q3-b", text: "quiz-q3-option-b" },
      { id: "q3-c", text: "quiz-q3-option-c" },
      { id: "q3-d", text: "quiz-q3-option-d" },
    ],
    correctAnswer: "q3-a",
    explanation: "quiz-q3-explanation",
  },
  {
    id: "question-4",
    question: "quiz-question-4",
    options: [
      { id: "q4-a", text: "quiz-q4-option-a" },
      { id: "q4-b", text: "quiz-q4-option-b" },
      { id: "q4-c", text: "quiz-q4-option-c" },
      { id: "q4-d", text: "quiz-q4-option-d" },
    ],
    correctAnswer: "q4-c",
    explanation: "quiz-q4-explanation",
  },
  {
    id: "question-5",
    question: "quiz-question-5",
    options: [
      { id: "q5-a", text: "quiz-q5-option-a" },
      { id: "q5-b", text: "quiz-q5-option-b" },
      { id: "q5-c", text: "quiz-q5-option-c" },
      { id: "q5-d", text: "quiz-q5-option-d" },
      { id: "q5-e", text: "quiz-q5-option-e" },
    ],
    correctAnswer: "q5-d",
    explanation: "quiz-q5-explanation",
  },
  {
    id: "question-6",
    question: "quiz-question-6",
    options: [
      { id: "q6-a", text: "quiz-q6-option-a" },
      { id: "q6-b", text: "quiz-q6-option-b" },
      { id: "q6-c", text: "quiz-q6-option-c" },
      { id: "q6-d", text: "quiz-q6-option-d" },
      { id: "q6-e", text: "quiz-q6-option-e" },
    ],
    correctAnswer: "q6-b",
    explanation: "quiz-q6-explanation",
  },
];

// Get a random selection of quiz questions
const getRandomQuizQuestions = (count: number = 3): QuizQuestion[] => {
  return shuffle(allQuizQuestions)
    .map((question) => ({ ...question, options: shuffle(question.options) }))
    .slice(0, count);
};

type PhishingFrenzyGameState = {
  currentStage: GameStage;
  currentEmailIndex: number;
  currentQuizIndex: number;
  complete: boolean;
  score: number;
  correctIdentifications: number;
  incorrectIdentifications: number;
  playerChoices: Record<
    string,
    {
      correctlyIdentified: boolean;
      pointsEarned: number;
    }
  >;
  quizAnswers: Record<
    string,
    {
      answerId: string;
      correct: boolean;
      pointsEarned: number;
    }
  >;
};

const defaultGameState: PhishingFrenzyGameState = {
  currentStage: "email",
  currentEmailIndex: 0,
  currentQuizIndex: 0,
  complete: false,
  score: 0,
  correctIdentifications: 0,
  incorrectIdentifications: 0,
  playerChoices: {},
  quizAnswers: {},
};

export const PhishingFrenzyGameEngine: FC<
  GameEnginePropsBase<PhishingFrenzyGameState>
> = ({ initialGameState }) => {
  const router = useRouter();
  const t = useTranslations("PHISHING_FRENZY");
  const tNotifications = useTranslations("notifications");

  const [gameState, setGameState] = useState<PhishingFrenzyGameState>(
    initialGameState ?? defaultGameState
  );

  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [selectedPhishingStatus, setSelectedPhishingStatus] = useState<
    boolean | null
  >(null);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<string | null>(
    null
  );
  const [showQuizFeedback, setShowQuizFeedback] = useState<boolean>(false);

  // Initialize with random emails and quiz questions
  const [emailChallenges, setEmailChallenges] = useState<EmailTemplate[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);

  const currentEmail = emailChallenges[gameState.currentEmailIndex];
  const currentQuiz = quizQuestions[gameState.currentQuizIndex];

  const [isClient, setIsClient] = useState(false);

  // Run this effect only once after component mounts (client-side only)
  useEffect(() => {
    setIsClient(true);
    setEmailChallenges(getRandomEmailChallenges(8));
    setQuizQuestions(getRandomQuizQuestions(3));
  }, []);

  // Function to identify an email as phishing or legitimate
  const identifyEmail = async (isPhishing: boolean) => {
    setSelectedPhishingStatus(isPhishing);

    // Determine if the identification was correct
    const isCorrect = isPhishing === currentEmail.isPhishing;

    // Update feedback message
    setFeedbackMessage(
      isCorrect
        ? t("game.feedback.correct-identification")
        : t("game.feedback.incorrect-identification")
    );

    // Update game state
    const updatedState = { ...gameState };

    if (isCorrect) {
      updatedState.correctIdentifications++;
      updatedState.score += 15; // Base points for correct identification
    } else {
      updatedState.incorrectIdentifications++;
    }

    updatedState.playerChoices[currentEmail.id] = {
      correctlyIdentified: isCorrect,
      pointsEarned: isCorrect ? 15 : 0,
    };

    setGameState(updatedState);
    setShowFeedback(true);
  };

  // Function to advance to the next email or quiz
  const moveToNext = async () => {
    const updatedState = { ...gameState };

    // If this is a strategy session (quiz) turn - only show once after the 4th email
    const shouldShowQuiz =
      updatedState.currentEmailIndex === 3 &&
      updatedState.currentQuizIndex < quizQuestions.length;

    if (shouldShowQuiz) {
      updatedState.currentStage = "quiz";
    } else if (updatedState.currentEmailIndex >= emailChallenges.length - 1) {
      // Complete the game if we're at the last email
      updatedState.complete = true;
      updatedState.currentStage = "results";
    } else {
      // Move to next email
      updatedState.currentEmailIndex++;
    }

    setGameState(updatedState);
    setShowFeedback(false);
    setSelectedPhishingStatus(null);

    // Save game state
    const updateResult = await updateGameStateAction(
      "PHISHING_FRENZY",
      updatedState,
      phishingFrenzyIntroSlides.length +
        updatedState.currentEmailIndex +
        updatedState.currentQuizIndex +
        (updatedState.complete ? 1 : 0),
      updatedState.complete ? updatedState.score : undefined
    );

    if (updateResult.achievedHighScore) {
      notifyHighScore(tNotifications, router);
    }
    if (updateResult.achievedBadge) {
      notifyBadge(tNotifications, router);
    }
  };

  // Handle quiz answer selection
  const selectQuizAnswer = (answerId: string) => {
    setSelectedQuizAnswer(answerId);

    const isCorrect = answerId === currentQuiz.correctAnswer;
    const pointsEarned = isCorrect ? 10 : 0;

    // Update game state
    const updatedState = { ...gameState };
    updatedState.quizAnswers[currentQuiz.id] = {
      answerId,
      correct: isCorrect,
      pointsEarned,
    };

    if (isCorrect) {
      updatedState.score += pointsEarned;
    }

    setGameState(updatedState);
    setShowQuizFeedback(true);
  };

  // Move to next quiz question
  const moveToNextQuiz = async () => {
    const updatedState = { ...gameState };

    if (
      updatedState.currentQuizIndex >= quizQuestions.length - 1 &&
      updatedState.currentEmailIndex >= emailChallenges.length - 1
    ) {
      // End game if we've completed all emails and quizzes
      updatedState.complete = true;
      updatedState.currentStage = "results";
    } else if (updatedState.currentQuizIndex >= quizQuestions.length - 1) {
      // Move back to emails if we've completed all quizzes but not all emails
      updatedState.currentStage = "email";
      updatedState.currentEmailIndex++;
    } else {
      // Move to next quiz
      updatedState.currentQuizIndex++;
    }

    setGameState(updatedState);
    setShowQuizFeedback(false);
    setSelectedQuizAnswer(null);

    // Save game state
    const updateResult = await updateGameStateAction(
      "PHISHING_FRENZY",
      updatedState,
      phishingFrenzyIntroSlides.length +
        updatedState.currentEmailIndex +
        updatedState.currentQuizIndex,
      updatedState.complete ? updatedState.score : undefined
    );

    if (updateResult.achievedHighScore) {
      notifyHighScore(tNotifications, router);
    }
    if (updateResult.achievedBadge) {
      notifyBadge(tNotifications, router);
    }
  };

  // Restart the game
  const restartGame = () => {
    // Reset game state
    setGameState(defaultGameState);
    setShowFeedback(false);
    setFeedbackMessage("");
    setSelectedPhishingStatus(null);
    setSelectedQuizAnswer(null);
    setShowQuizFeedback(false);

    // Generate new randomized content for replay
    setEmailChallenges(getRandomEmailChallenges(8));
    setQuizQuestions(getRandomQuizQuestions(3));
  };

  // Parse and render email content, transforming text in square brackets into buttons with tooltips
  const renderEmailContent = (
    content: string,
    links?: string[]
  ): ReactNode[] => {
    if (!content) return [];

    // Split the content by square bracket patterns
    const regex = /\[(.*?)\]/g;
    const parts = content.split(regex);
    const result: ReactNode[] = [];
    let linkIndex = 0;

    // Process each part
    for (let i = 0; i < parts.length; i++) {
      // If it's an even index, it's regular text
      if (i % 2 === 0) {
        result.push(<span key={`text-${i}`}>{parts[i]}</span>);
      }
      // If it's an odd index, it's text within brackets that should be a button
      else {
        const buttonText = parts[i];

        const link =
          links && links.length > linkIndex
            ? links[linkIndex]
            : "No link available";

        result.push(
          <span key={`button-${i}`} className="inline-block relative group">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={(e) => e.preventDefault()}>
                    {buttonText}
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="text-sm">{link}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </span>
        );

        linkIndex++;
      }
    }

    return result;
  };

  // Render the email challenge UI
  const renderEmailChallenge = () => {
    return (
      <div className="w-full max-w-3xl">
        <Card>
          <CardContent className="p-6">
            <div className="mb-4">
              <div className="mb-2 flex justify-between">
                <span>
                  {t("game.challenge.title", {
                    current: gameState.currentEmailIndex + 1,
                    total: emailChallenges.length,
                  })}
                </span>
                <span className="font-medium">
                  {t("game.challenge.score")}: {gameState.score}
                </span>
              </div>
              <Progress
                value={
                  (gameState.currentEmailIndex / emailChallenges.length) * 100
                }
                className="h-2"
              />
            </div>

            {/* Email viewer */}
            <div className="border rounded-md p-4 mb-6 bg-white dark:bg-gray-800 shadow-sm">
              <div className="flex justify-between mb-4 pb-2 border-b">
                <div>
                  <p className="font-medium">
                    {t("game.email.from")}:{" "}
                    {t(`game.emails.${currentEmail.id}.${currentEmail.sender}`)}
                  </p>
                  <p>
                    {t("game.email.subject")}:{" "}
                    {t(
                      `game.emails.${currentEmail.id}.${currentEmail.subject}`
                    )}
                  </p>
                </div>
                <div className="text-sm text-gray-500">
                  {t("game.email.date")}
                </div>
              </div>
              <div className="mb-4 whitespace-pre-line">
                {renderEmailContent(
                  t(`game.emails.${currentEmail.id}.${currentEmail.content}`),
                  currentEmail.relatedLinks
                )}
              </div>
            </div>

            {/* Decision section - only show if feedback is not displayed */}
            {!showFeedback ? (
              <>
                <h3 className="text-lg font-medium mb-2">
                  {t("game.challenge.question")}
                </h3>
                <div className="mb-6 flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => identifyEmail(false)}
                    className="flex-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                  >
                    {t("game.challenge.legitimate")}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => identifyEmail(true)}
                    className="flex-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                  >
                    {t("game.challenge.phishing")}
                  </Button>
                </div>
              </>
            ) : (
              <>
                {/* Feedback section */}
                <div
                  className={`p-4 mb-6 rounded-md ${
                    selectedPhishingStatus === currentEmail.isPhishing
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                  }`}
                >
                  <p className="font-medium mb-2">{feedbackMessage}</p>
                  <p>
                    {currentEmail.isPhishing
                      ? t("game.feedback.was-phishing")
                      : t("game.feedback.was-legitimate")}
                  </p>
                  {currentEmail.isPhishing &&
                    currentEmail.phishingIndicators && (
                      <div className="mt-2">
                        <p className="font-medium">
                          {t("game.feedback.indicators")}:
                        </p>
                        <ul className="list-disc list-inside">
                          {currentEmail.phishingIndicators.map(
                            (indicator: string, idx: number) => (
                              <li key={idx}>
                                {t(`game.feedback.${indicator}`)}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  {!currentEmail.isPhishing &&
                    currentEmail.legitimateIndicators && (
                      <div className="mt-2">
                        <p className="font-medium">
                          {t("game.feedback.legitimate-indicators")}:
                        </p>
                        <ul className="list-disc list-inside">
                          {currentEmail.legitimateIndicators.map(
                            (indicator: string, idx: number) => (
                              <li key={idx}>
                                {t(`game.feedback.${indicator}`)}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                </div>

                <div className="flex justify-center">
                  <Button onClick={moveToNext} className="px-8">
                    {t("game.challenge.next")}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render the quiz challenge UI
  const renderQuizChallenge = () => {
    return (
      <div className="w-full max-w-3xl">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">{t("game.quiz.title")}</h2>
            <p className="mb-6 text-sm">{t("game.quiz.description")}</p>

            <div className="border rounded-md p-4 mb-6 bg-white dark:bg-gray-800 shadow-sm">
              <h3 className="text-lg font-medium mb-4">
                {t(`game.quiz.${currentQuiz.question}`)}
              </h3>

              <div className="grid gap-3">
                {currentQuiz.options.map((option) => (
                  <Button
                    key={option.id}
                    variant={
                      selectedQuizAnswer === option.id ? "default" : "outline"
                    }
                    onClick={() =>
                      !showQuizFeedback && selectQuizAnswer(option.id)
                    }
                    disabled={showQuizFeedback}
                    className={`justify-start text-left whitespace-normal break-words h-auto py-3 ${
                      showQuizFeedback &&
                      option.id === currentQuiz.correctAnswer
                        ? "bg-green-100 border-green-500 text-green-800 dark:bg-green-900 dark:text-green-100"
                        : ""
                    } ${
                      showQuizFeedback &&
                      option.id === selectedQuizAnswer &&
                      option.id !== currentQuiz.correctAnswer
                        ? "bg-red-100 border-red-500 text-red-800 dark:bg-red-900 dark:text-red-100"
                        : ""
                    }`}
                  >
                    {t(`game.quiz.${option.text}`)}
                  </Button>
                ))}
              </div>

              {showQuizFeedback && (
                <>
                  <div
                    className={`mt-4 p-4 rounded-md ${
                      selectedQuizAnswer === currentQuiz.correctAnswer
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                    }`}
                  >
                    <p className="font-medium">
                      {selectedQuizAnswer === currentQuiz.correctAnswer
                        ? t("game.quiz.correct-answer")
                        : t("game.quiz.incorrect-answer")}
                    </p>
                    <p className="mt-2">
                      {t(`game.quiz.${currentQuiz.explanation}`)}
                    </p>
                  </div>

                  <div className="flex justify-center mt-4">
                    <Button onClick={moveToNextQuiz} className="px-8">
                      {t("game.challenge.next")}
                    </Button>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">
                {t("game.quiz.progress", {
                  current: gameState.currentQuizIndex + 1,
                  total: quizQuestions.length,
                })}
              </span>
              <span className="font-medium">
                {t("game.challenge.score")}: {gameState.score}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render the results screen
  const renderResults = () => {
    // Calculate performance metrics
    const totalEmails = emailChallenges.length;
    const correctIdentifications = gameState.correctIdentifications;
    const identificationAccuracy = Math.round(
      (correctIdentifications / totalEmails) * 100
    );

    // Calculate quiz performance
    const totalQuizzes = Object.keys(gameState.quizAnswers).length;
    const correctQuizAnswers = Object.values(gameState.quizAnswers).filter(
      (a) => a.correct
    ).length;
    const quizAccuracy =
      totalQuizzes > 0
        ? Math.round((correctQuizAnswers / totalQuizzes) * 100)
        : 0;

    // Calculate overall performance (out of 100)
    const maxScore = totalEmails * 15 + totalQuizzes * 10; // Max possible score
    const scorePercentage =
      maxScore > 0
        ? Math.min(100, Math.round((gameState.score / maxScore) * 100))
        : 0;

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="p-4 border rounded-md">
                <h3 className="font-bold mb-2">
                  {t("game.results.email-performance")}
                </h3>
                <p>
                  {t("game.results.emails-identified")}:{" "}
                  {correctIdentifications}/{totalEmails}
                </p>
                <p>
                  {t("game.results.identification-accuracy")}:{" "}
                  {identificationAccuracy}%
                </p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-bold mb-2">
                  {t("game.results.quiz-performance")}
                </h3>
                <p>
                  {t("game.results.questions-correct")}: {correctQuizAnswers}/
                  {totalQuizzes}
                </p>
                <p>
                  {t("game.results.quiz-accuracy")}: {quizAccuracy}%
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold mb-2">
                {t("game.results.key-takeaways")}
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>{t("game.results.takeaway-1")}</li>
                <li>{t("game.results.takeaway-2")}</li>
                <li>{t("game.results.takeaway-3")}</li>
              </ul>
            </div>

            <div className="border-t pt-4 mt-6 flex justify-center">
              <Button onClick={restartGame} className="px-8">
                {t("game.results.play-again")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render different stages of the game
  const renderGameStage = () => {
    if (
      !isClient ||
      emailChallenges.length === 0 ||
      quizQuestions.length === 0
    ) {
      return <div>Loading game...</div>; // Or a nicer loading component
    }
    switch (gameState.currentStage) {
      case "email":
        return renderEmailChallenge();
      case "quiz":
        return renderQuizChallenge();
      case "results":
        return renderResults();
      default:
        return renderEmailChallenge();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {renderGameStage()}
    </div>
  );
};
