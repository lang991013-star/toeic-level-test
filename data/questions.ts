export interface Question {
  id: number;
  section: "LC" | "RC" | "VOCAB";
  question: string;
  choices: string[];
  correctAnswer: number; // 0-based index
  image?: string; // 이미지 URL (선택사항)
  audio?: string; // 오디오 파일 URL (선택사항)
  subQuestion?: string; // 하위 질문 (박스 안에 표시)
}

export const questions: Question[] = [
  // LC 문제 5개
  {
    id: 1,
    section: "LC",
    question: "사진에 나타난 상황을 가장 잘 설명하는 문장을 하나 고르세요.",
    choices: ["(A)", "(B)", "(C)", "(D)"],
    correctAnswer: 3,
    image: "/image/photo1.jpg",
    audio: "/audio/question1.mp3",
  },
  {
    id: 2,
    section: "LC",
    question: "사진에 나타난 상황을 가장 잘 설명하는 문장을 하나 고르세요.",
    choices: ["(A)", "(B)", "(C)", "(D)"],
    correctAnswer: 1,
    image: "/image/photo2.jpg",
    audio: "/audio/question2.mp3",
  },
  {
    id: 3,
    section: "LC",
    question: "질문에 가장 적절한 응답을 고르세요.",
    choices: ["(A)", "(B)", "(C)"],
    correctAnswer: 2,
    audio: "/audio/question3.mp3",
  },
  {
    id: 4,
    section: "LC",
    question: "질문에 가장 적절한 응답을 고르세요.",
    choices: ["(A)", "(B)", "(C)"],
    correctAnswer: 2,
    audio: "/audio/question4.mp3",
  },
  {
    id: 5,
    section: "LC",
    question: "대화를 잘 듣고, 아래 질문에 알맞은 대답을 고르세요.",
    subQuestion: "What is mentioned about the bicycle rentals?",
    choices: [
      "A. They each belong to a specific rental station.",
      "B. They must be returned before midnight.",
      "C. They should be brought back with a receipt.",
      "D. They cannot be rented for more than an hour."
    ],
    correctAnswer: 2,
    audio: "/audio/question5.mp3",
  },
  // RC 문제 5개
  {
    id: 6,
    section: "RC",
    question:
      "The week-long planning session was concluded ___ with a summary of the organization's new goals and strategic plans.",
    choices: ["success", "successful", "successfulness", "successfully"],
    correctAnswer: 3
  },
  {
    id: 7,
    section: "RC",
    question:
      "At the end of the training session, the instructor will summarize the ___ points for participants.",
    choices: ["optional", "essential", "radical", "durable"],
    correctAnswer: 1
  },
  {
    id: 8,
    section: "RC",
    question:
      "Ms. Lee was promoted ___ her outstanding performance during the last quarter.",
    choices: ["due to", "because", "although", "instead of"],
    correctAnswer: 0
  },
  {
    id: 9,
    section: "RC",
    question:
      "All visitors must sign in at the front desk ___ entering the building.",
    choices: ["before", "during", "while", "since"],
    correctAnswer: 0
  },
  {
    id: 10,
    section: "RC",
    question:
      "Offering an easy payment plan for tuition fees helps the university ___ new students who cannot afford to pay for college education.",
    choices: ["attraction", "attractive", "attracting", "to attract"],
    correctAnswer: 3
  },
  // VOCAB 문제 5개
  {
    id: 11,
    section: "VOCAB",
    question: "The word 'simultaneously' most nearly means:",
    choices: [
      "동시에",
      "점진적으로",
      "개별적으로",
      "즉시"
    ],
    correctAnswer: 0
  },
  {
    id: 12,
    section: "VOCAB",
    question: "The word 'confirm' is closest in meaning to:",
    choices: [
      "취소하다",
      "확인하다",
      "연기하다",
      "제안하다"
    ],
    correctAnswer: 1
  },
  {
    id: 13,
    section: "VOCAB",
    question: "The word 'efficient' most nearly means:",
    choices: [
      "효율적인",
      "정확한",
      "복잡한",
      "느린"
    ],
    correctAnswer: 0
  },
  {
    id: 14,
    section: "VOCAB",
    question: "The word 'postpone' is closest in meaning to:",
    choices: [
      "앞당기다",
      "취소하다",
      "연기하다",
      "결정하다"
    ],
    correctAnswer: 2
  },
  {
    id: 15,
    section: "VOCAB",
    question: "The word 'negotiate' most nearly means:",
    choices: [
      "요구하다",
      "협상하다",
      "보고하다",
      "지시하다"
    ],
    correctAnswer: 1
  },
];
