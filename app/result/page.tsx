"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { questions, Question } from "@/data/questions";

function ResultContent() {
  const searchParams = useSearchParams();
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  
  const lc = parseInt(searchParams.get("lc") || "0", 10);
  const rc = parseInt(searchParams.get("rc") || "0", 10);
  const vocab = parseInt(searchParams.get("vocab") || "0", 10);
  const total = parseInt(searchParams.get("total") || "0", 10);
  
  const totalQuestions = 15;
  const percentage = (total / totalQuestions) * 100;

  useEffect(() => {
    // 세션 스토리지에서 선택한 답들 가져오기
    const savedAnswers = sessionStorage.getItem("testAnswers");
    if (savedAnswers) {
      setUserAnswers(JSON.parse(savedAnswers));
    }
  }, []);

  const getLevel = (percentage: number): string => {
    if (percentage < 35) return "Beginner";
    if (percentage < 60) return "Intermediate";
    if (percentage < 80) return "Upper-Intermediate";
    return "Advanced";
  };

  const level = getLevel(percentage);
  const levelColor = 
    percentage < 35 ? "text-red-600 dark:text-red-400" :
    percentage < 60 ? "text-orange-600 dark:text-orange-400" :
    percentage < 80 ? "text-yellow-600 dark:text-yellow-400" :
    "text-green-600 dark:text-green-400";


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-6 px-6 py-12">
        <div className="w-full rounded-2xl bg-white p-8 shadow-lg dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-8">
            <h1 className="text-2xl font-bold text-black dark:text-zinc-50">
              테스트 결과
            </h1>

            {/* 점수 표시 */}
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
                <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                  LC 점수
                </span>
                <span className="text-xl font-bold text-black dark:text-zinc-50">
                  {lc} / 5
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
                <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                  RC 점수
                </span>
                <span className="text-xl font-bold text-black dark:text-zinc-50">
                  {rc} / 5
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
                <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                  어휘 점수
                </span>
                <span className="text-xl font-bold text-black dark:text-zinc-50">
                  {vocab} / 5
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
                <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                  총점
                </span>
                <span className="text-xl font-bold text-black dark:text-zinc-50">
                  {total} / {totalQuestions}
                </span>
              </div>
            </div>

            {/* 레벨 표시 */}
            <div className="w-full rounded-lg border-2 border-zinc-200 bg-zinc-50 p-6 text-center dark:border-zinc-700 dark:bg-zinc-800">
              <p className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                레벨
              </p>
              <p className={`text-3xl font-bold ${levelColor}`}>
                {level}
              </p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
                정답률: {percentage.toFixed(0)}%
              </p>
            </div>

            {/* 오답 확인 버튼 */}
            <button
              onClick={() => setShowReviewModal(true)}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              오답 확인
            </button>

            {/* 다시 풀기 버튼 */}
            <Link
              href="/"
              className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-base font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-700"
            >
              다시 풀기
            </Link>
          </div>
        </div>
      </main>

      {/* 오답 확인 모달 */}
      {showReviewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
          onClick={() => setShowReviewModal(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-lg dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black dark:text-zinc-50">
                오답 확인
              </h2>
              <button
                onClick={() => setShowReviewModal(false)}
                className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <ReviewContent userAnswers={userAnswers} />
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowReviewModal(false)}
                className="rounded-full bg-black px-6 py-2 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 틀린 문제 필터링 (섹션별)
function getWrongQuestions(section: "LC" | "RC" | "VOCAB", answers: number[]) {
  const sectionQuestions = questions.filter((q) => q.section === section);
  const sectionStartIndex = section === "LC" ? 0 : section === "RC" ? 5 : 10;
  
  return sectionQuestions
    .map((question, idx) => {
      const questionIndex = sectionStartIndex + idx;
      const userAnswer = answers[questionIndex];
      // userAnswer가 undefined일 수 있으므로 명시적 체크
      if (userAnswer === undefined) return null;
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (!isCorrect) {
        return {
          question,
          questionNumber: questionIndex + 1,
          userAnswer,
          correctAnswer: question.correctAnswer,
        };
      }
      return null;
    })
    .filter((item): item is { question: Question; questionNumber: number; userAnswer: number; correctAnswer: number } => item !== null);
}

function ReviewContent({ userAnswers }: { userAnswers: number[] }) {
  // 모달 내부에서 오답 계산 (userAnswers가 제대로 전달됨)
  const wrongLC = getWrongQuestions("LC", userAnswers);
  const wrongRC = getWrongQuestions("RC", userAnswers);
  const wrongVOCAB = getWrongQuestions("VOCAB", userAnswers);

  return (
    <div className="space-y-8">
      {/* LC 오답 */}
      {wrongLC.length > 0 && (
                <div>
                  <h3 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
                    LC ({wrongLC.length}문제)
                  </h3>
                  <div className="space-y-4">
                    {wrongLC.map((item) => (
                      <div
                        key={item.question.id}
                        className="rounded-lg border-2 border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20"
                      >
                        <p className="mb-2 font-medium text-zinc-700 dark:text-zinc-300">
                          {item.questionNumber}번. {item.question.question}
                        </p>
                        <div className="space-y-2">
                          {item.question.choices.map((choice, idx) => {
                            const isUserAnswer = idx === item.userAnswer;
                            const isCorrectAnswer = idx === item.correctAnswer;
                            let bgColor = "bg-white dark:bg-zinc-800";
                            let borderColor = "border-zinc-200 dark:border-zinc-700";
                            let textColor = "text-zinc-700 dark:text-zinc-300";

                            if (isCorrectAnswer) {
                              bgColor = "bg-green-100 dark:bg-green-900/30";
                              borderColor = "border-green-300 dark:border-green-700";
                              textColor = "text-green-800 dark:text-green-300";
                            } else if (isUserAnswer) {
                              bgColor = "bg-red-100 dark:bg-red-900/30";
                              borderColor = "border-red-300 dark:border-red-700";
                              textColor = "text-red-800 dark:text-red-300";
                            }

                            return (
                              <div
                                key={idx}
                                className={`rounded-lg border ${borderColor} ${bgColor} p-3 ${textColor}`}
                              >
                                <span className="font-medium">
                                  {isCorrectAnswer && "✓ 정답: "}
                                  {isUserAnswer && !isCorrectAnswer && "✗ 내 답: "}
                                  {choice}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RC 오답 */}
              {wrongRC.length > 0 && (
                <div>
                  <h3 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
                    RC ({wrongRC.length}문제)
                  </h3>
                  <div className="space-y-4">
                    {wrongRC.map((item) => (
                      <div
                        key={item.question.id}
                        className="rounded-lg border-2 border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20"
                      >
                        <p className="mb-2 font-medium text-zinc-700 dark:text-zinc-300">
                          {item.questionNumber}번. {item.question.question}
                        </p>
                        <div className="space-y-2">
                          {item.question.choices.map((choice, idx) => {
                            const isUserAnswer = idx === item.userAnswer;
                            const isCorrectAnswer = idx === item.correctAnswer;
                            let bgColor = "bg-white dark:bg-zinc-800";
                            let borderColor = "border-zinc-200 dark:border-zinc-700";
                            let textColor = "text-zinc-700 dark:text-zinc-300";

                            if (isCorrectAnswer) {
                              bgColor = "bg-green-100 dark:bg-green-900/30";
                              borderColor = "border-green-300 dark:border-green-700";
                              textColor = "text-green-800 dark:text-green-300";
                            } else if (isUserAnswer) {
                              bgColor = "bg-red-100 dark:bg-red-900/30";
                              borderColor = "border-red-300 dark:border-red-700";
                              textColor = "text-red-800 dark:text-red-300";
                            }

                            return (
                              <div
                                key={idx}
                                className={`rounded-lg border ${borderColor} ${bgColor} p-3 ${textColor}`}
                              >
                                <span className="font-medium">
                                  {isCorrectAnswer && "✓ 정답: "}
                                  {isUserAnswer && !isCorrectAnswer && "✗ 내 답: "}
                                  {choice}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* VOCAB 오답 */}
              {wrongVOCAB.length > 0 && (
                <div>
                  <h3 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
                    어휘 ({wrongVOCAB.length}문제)
                  </h3>
                  <div className="space-y-4">
                    {wrongVOCAB.map((item) => (
                      <div
                        key={item.question.id}
                        className="rounded-lg border-2 border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20"
                      >
                        <p className="mb-2 font-medium text-zinc-700 dark:text-zinc-300">
                          {item.questionNumber}번. {item.question.question}
                        </p>
                        <div className="space-y-2">
                          {item.question.choices.map((choice, idx) => {
                            const isUserAnswer = idx === item.userAnswer;
                            const isCorrectAnswer = idx === item.correctAnswer;
                            let bgColor = "bg-white dark:bg-zinc-800";
                            let borderColor = "border-zinc-200 dark:border-zinc-700";
                            let textColor = "text-zinc-700 dark:text-zinc-300";

                            if (isCorrectAnswer) {
                              bgColor = "bg-green-100 dark:bg-green-900/30";
                              borderColor = "border-green-300 dark:border-green-700";
                              textColor = "text-green-800 dark:text-green-300";
                            } else if (isUserAnswer) {
                              bgColor = "bg-red-100 dark:bg-red-900/30";
                              borderColor = "border-red-300 dark:border-red-700";
                              textColor = "text-red-800 dark:text-red-300";
                            }

                            return (
                              <div
                                key={idx}
                                className={`rounded-lg border ${borderColor} ${bgColor} p-3 ${textColor}`}
                              >
                                <span className="font-medium">
                                  {isCorrectAnswer && "✓ 정답: "}
                                  {isUserAnswer && !isCorrectAnswer && "✗ 내 답: "}
                                  {choice}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

      {/* 모든 문제를 맞춘 경우 */}
      {wrongLC.length === 0 && wrongRC.length === 0 && wrongVOCAB.length === 0 && userAnswers.length === questions.length && (
        <div className="rounded-lg bg-green-50 p-6 text-center dark:bg-green-900/20">
          <p className="text-lg font-semibold text-green-800 dark:text-green-300">
            모든 문제를 정답으로 맞추셨습니다! 🎉
          </p>
        </div>
      )}
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="text-black dark:text-zinc-50">로딩 중...</div>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}

