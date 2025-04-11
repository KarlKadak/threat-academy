import { IntroSlide } from "@/types/game";
import { shuffle } from "@/lib/utils";

export const phishingFrenzyGameProgressMax = 11;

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
  relatedLinks?: string[];
  phishingIndicators?: string[];
  legitimateIndicators?: string[];
  phishingType?: string;
};

// The complete collection of email challenges for the game
export const allEmailChallenges: EmailTemplate[] = [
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
export const getRandomEmailChallenges = (
  count: number = 8
): EmailTemplate[] => {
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
export type QuizQuestion = {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
};

// The quiz questions for strategy sessions
export const allQuizQuestions: QuizQuestion[] = [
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
export const getRandomQuizQuestions = (count: number = 3): QuizQuestion[] => {
  return shuffle(allQuizQuestions)
    .map((question) => ({ ...question, options: shuffle(question.options) }))
    .slice(0, count);
};
