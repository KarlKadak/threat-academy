import { IntroSlide } from "@/types/game";

export const phishingFrenzyIntroSlides: IntroSlide[] = [
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-1.title",
    descriptionKey: "slide-1.description",
  },
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-2.title",
    descriptionKey: "slide-2.description",
  },
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-3.title",
    descriptionKey: "slide-3.description",
    bulletPointKeys: [
      "slide-3.bulletPoints.point-1",
      "slide-3.bulletPoints.point-2",
      "slide-3.bulletPoints.point-3",
    ],
  },
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-4.title",
    descriptionKey: "slide-4.description",
    bulletPointKeys: [
      "slide-4.bulletPoints.point-1",
      "slide-4.bulletPoints.point-2",
      "slide-4.bulletPoints.point-3",
      "slide-4.bulletPoints.point-4",
    ],
  },
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-5.title",
    descriptionKey: "slide-5.description",
    bulletPointKeys: [
      "slide-5.bulletPoints.point-1",
      "slide-5.bulletPoints.point-2",
      "slide-5.bulletPoints.point-3",
    ],
  },
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-6.title",
    descriptionKey: "slide-6.description",
    bulletPointKeys: [
      "slide-6.bulletPoints.point-1",
      "slide-6.bulletPoints.point-2",
      "slide-6.bulletPoints.point-3",
      "slide-6.bulletPoints.point-4",
    ],
  },
  {
    translationNamespace: "PHISHING_FRENZY",
    titleKey: "slide-7.title",
    descriptionKey: "slide-7.description",
  },
];

// Email templates for the game
export type EmailTemplate = {
  id: string;
  subject: string;
  sender: string;
  content: string;
  isPhishing: boolean;
  phishingIndicators?: string[];
  legitimateIndicators?: string[];
  phishingType?: string;
};

// The email challenges for the game
export const emailChallenges: EmailTemplate[] = [
  {
    id: "bank-update",
    subject: "subject-bank-update",
    sender: "sender-bank-update",
    content: "content-bank-update",
    isPhishing: true,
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
    phishingIndicators: [
      "credential-request",
      "suspicious-sender",
      "generic-greeting",
      "urgent-action",
    ],
    phishingType: "spear-phishing",
  },
  {
    id: "shipping-update",
    subject: "subject-shipping-update",
    sender: "sender-shipping-update",
    content: "content-shipping-update",
    isPhishing: false,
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
    phishingIndicators: [
      "unusual-request",
      "authority-figure",
      "suspicious-timing",
      "urgent-action",
    ],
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
    phishingIndicators: [
      "suspicious-attachment",
      "generic-greeting",
      "typos-grammar-errors",
      "suspicious-sender",
    ],
    phishingType: "malware",
  },
];

// Quiz questions for strategy sessions
export type QuizQuestion = {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
};

// The quiz questions for strategy sessions
export const quizQuestions: QuizQuestion[] = [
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
];
