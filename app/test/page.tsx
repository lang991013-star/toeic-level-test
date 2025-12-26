"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";

export default function TestPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | undefined)[]>(new Array(questions.length).fill(undefined));
  const [showTransition, setShowTransition] = useState(false);
  const [transitionMessage, setTransitionMessage] = useState("");
  const [audioPlayed, setAudioPlayed] = useState<boolean[]>(new Array(questions.length).fill(false));
  const [showAudioWarning, setShowAudioWarning] = useState(false);
  const [audioRef, setAudioRef] = useState<HTMLAudioElement | null>(null);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const isFirstQuestion = currentIndex === 0;
  const selectedAnswer = answers[currentIndex];

  // LC 섹션이 끝났는지 확인 (5번 문제까지, index 4)
  const isLCEnd = currentIndex === 4;
  // RC 섹션이 끝났는지 확인 (10번 문제까지, index 9)
  const isRCEnd = currentIndex === 9;

  const handleChoiceSelect = (choiceIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = choiceIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (selectedAnswer === undefined) return; // 답을 선택하지 않았으면 넘어갈 수 없음

    if (isLCEnd) {
      // LC 섹션 끝 -> RC 전환 화면 표시
      setTransitionMessage("RC 섹션으로 넘어갑니다");
      setShowTransition(true);
      setTimeout(() => {
        setShowTransition(false);
        setCurrentIndex((prev) => prev + 1);
      }, 1000);
    } else if (isRCEnd) {
      // RC 섹션 끝 -> 어휘 테스트 전환 화면 표시
      setTransitionMessage("어휘 테스트로 넘어갑니다");
      setShowTransition(true);
      setTimeout(() => {
        setShowTransition(false);
        setCurrentIndex((prev) => prev + 1);
      }, 1000);
    } else if (isLastQuestion) {
      // 마지막 문제 -> 결과 페이지로 이동
      const finalAnswers = answers.filter((ans): ans is number => ans !== undefined);
      const lcScore = finalAnswers.slice(0, 5).filter((ans, idx) => ans === questions[idx].correctAnswer).length;
      const rcScore = finalAnswers.slice(5, 10).filter((ans, idx) => ans === questions[idx + 5].correctAnswer).length;
      const vocabScore = finalAnswers.slice(10, 15).filter((ans, idx) => ans === questions[idx + 10].correctAnswer).length;
      const totalScore = lcScore + rcScore + vocabScore;
      // 선택한 답들을 세션 스토리지에 저장
      sessionStorage.setItem("testAnswers", JSON.stringify(finalAnswers));
      router.push(`/result?lc=${lcScore}&rc=${rcScore}&vocab=${vocabScore}&total=${totalScore}`);
    } else {
      // 다음 문제로 이동
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      // 오디오가 재생 중이면 중지
      if (audioRef) {
        audioRef.pause();
        audioRef.currentTime = 0;
      }
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleAudioPlay = () => {
    if (!currentQuestion.audio) return;
    
    // 이미 재생한 경우 재생하지 않음
    if (audioPlayed[currentIndex]) {
      return;
    }

    // 경고 메시지 표시 (확인 버튼을 눌러야 재생)
    setShowAudioWarning(true);
  };

  const handleConfirmAudioPlay = () => {
    if (!currentQuestion.audio) return;
    
    // 경고 메시지 숨김
    setShowAudioWarning(false);
    
    // 재생 시작 전 즉시 상태 업데이트 (중복 재생 방지)
    const newAudioPlayed = [...audioPlayed];
    newAudioPlayed[currentIndex] = true;
    setAudioPlayed(newAudioPlayed);
    
    // 오디오 재생
    const audio = new Audio(currentQuestion.audio);
    setAudioRef(audio);
    
    audio.play().catch((error) => {
      console.error("오디오 재생 실패:", error);
      // 재생 실패 시 상태를 다시 false로 되돌림
      const resetAudioPlayed = [...audioPlayed];
      resetAudioPlayed[currentIndex] = false;
      setAudioPlayed(resetAudioPlayed);
    });

    // 재생 완료 후 추가 처리 (이미 상태는 업데이트됨)
    audio.addEventListener("ended", () => {
      // 재생 완료
    });

    // 오류 발생 시 처리
    audio.addEventListener("error", () => {
      // 오류 발생 시 상태를 다시 false로 되돌림
      const resetAudioPlayed = [...audioPlayed];
      resetAudioPlayed[currentIndex] = false;
      setAudioPlayed(resetAudioPlayed);
    });
  };

  const handleCancelAudioPlay = () => {
    setShowAudioWarning(false);
  };

  // 문제가 변경될 때 오디오 정리
  useEffect(() => {
    if (audioRef) {
      audioRef.pause();
      audioRef.currentTime = 0;
    }
    setShowAudioWarning(false);
  }, [currentIndex]);

  // 섹션별 진행도 계산
  const getSectionProgress = () => {
    const section = currentQuestion.section;
    const sectionQuestions = questions.filter((q) => q.section === section);
    const currentSectionIndex = sectionQuestions.findIndex((q) => q.id === currentQuestion.id);
    return `${section} ${currentSectionIndex + 1}/${sectionQuestions.length}`;
  };

  if (showTransition) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="w-full max-w-md px-6">
          <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-zinc-900">
            <p className="text-center text-xl font-medium text-black dark:text-zinc-50">
              {transitionMessage}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-6 px-6 py-12">
        <div className="w-full rounded-2xl bg-white p-6 shadow-lg dark:bg-zinc-900">
          {/* 진행도 표시 */}
          <div className="mb-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {getSectionProgress()}
          </div>

          {/* 문제 */}
          <div className="mb-6">
            <div className="mb-4 flex items-center gap-3">
              <h2 className="flex-1 text-lg font-semibold text-black dark:text-zinc-50">
                {currentQuestion.question}
              </h2>
              {/* 오디오 재생 버튼 */}
              {currentQuestion.audio && (
                <button
                  onClick={handleAudioPlay}
                  disabled={audioPlayed[currentIndex]}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                    audioPlayed[currentIndex]
                      ? "border-zinc-300 bg-zinc-100 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-600"
                      : "border-zinc-300 bg-white text-black hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                  title={audioPlayed[currentIndex] ? "이미 재생했습니다" : "음성 재생"}
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.793L4.383 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.383l4-4.617a1 1 0 011.617-.793zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              )}
            </div>
            {/* 하위 질문이 있는 경우 박스 안에 표시 */}
            {currentQuestion.subQuestion && (
              <div className="mb-4 rounded-lg border-2 border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-600 dark:bg-zinc-800/50">
                <p className="text-sm font-medium text-black dark:text-zinc-50 whitespace-nowrap overflow-x-auto">
                  {currentQuestion.subQuestion}
                </p>
              </div>
            )}
            {/* 이미지가 있는 경우 표시 */}
            {currentQuestion.image && (
              <div className="mb-4 flex justify-center">
                <img
                  key={`${currentIndex}-${currentQuestion.image}`}
                  src={currentQuestion.image}
                  alt="문제 이미지"
                  className="max-w-full rounded-lg border border-zinc-200 dark:border-zinc-700"
                  style={{ maxHeight: "300px", objectFit: "contain" }}
                  onError={(e) => {
                    console.error("이미지 로드 실패:", currentQuestion.image);
                  }}
                />
              </div>
            )}
            <div className="flex flex-col gap-3">
              {currentQuestion.choices.map((choice, index) => {
                const isSelected = selectedAnswer === index;
                return (
                  <button
                    key={index}
                    onClick={() => handleChoiceSelect(index)}
                    className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-green-400 bg-green-50 text-black dark:border-green-600 dark:bg-green-900/30 dark:text-zinc-50"
                        : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    }`}
                  >
                    <span className="whitespace-nowrap block overflow-x-auto">
                      {choice}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 버튼 영역 */}
          <div className="flex gap-3">
            {!isFirstQuestion && (
              <button
                onClick={handlePrev}
                className="flex-1 rounded-full border border-zinc-200 bg-white px-4 py-3 text-base font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                이전 문제
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={selectedAnswer === undefined}
              className={`flex-1 rounded-full px-4 py-3 text-base font-medium text-white transition-colors ${
                selectedAnswer !== undefined
                  ? "bg-black hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                  : "bg-zinc-300 cursor-not-allowed dark:bg-zinc-700"
              }`}
            >
              {isLastQuestion ? "결과 보기" : "다음 문제"}
            </button>
          </div>
        </div>
      </main>

      {/* 오디오 재생 경고 팝업 */}
      {showAudioWarning && currentQuestion.audio && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
          onClick={handleCancelAudioPlay}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-6 text-center text-base text-zinc-700 dark:text-zinc-300">
              음원은 한 번만 들을 수 있습니다.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancelAudioPlay}
                className="rounded-full border border-zinc-200 bg-white px-6 py-2.5 text-base font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                취소
              </button>
              <button
                onClick={handleConfirmAudioPlay}
                className="rounded-full bg-black px-6 py-2.5 text-base font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

