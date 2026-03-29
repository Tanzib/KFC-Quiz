import { useState, useCallback } from "react";
import QuizStart from "@/components/QuizStart";
import QuizQuestion from "@/components/QuizQuestion";
import QuizResult from "@/components/QuizResult";
import { quizQuestions, mealResults } from "@/data/quizData";

type Phase = "start" | "quiz" | "result";

const Index = () => {
  const [phase, setPhase] = useState<Phase>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleStart = useCallback(() => {
    setPhase("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  }, []);

  const handleAnswer = useCallback(
    (mealId: string) => {
      const newAnswers = [...answers, mealId];
      setAnswers(newAnswers);

      if (currentQuestion + 1 < quizQuestions.length) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        setPhase("result");
      }
    },
    [answers, currentQuestion]
  );

  const getResult = () => {
    const counts: Record<string, number> = {};
    answers.forEach((id) => {
      counts[id] = (counts[id] || 0) + 1;
    });
    const topId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "hotCrispy";
    return mealResults[topId];
  };

  return (
    <div className="min-h-screen bg-background">
      {phase === "start" && <QuizStart onStart={handleStart} />}
      {phase === "quiz" && (
        <QuizQuestion
          key={currentQuestion}
          question={quizQuestions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={quizQuestions.length}
          onAnswer={handleAnswer}
        />
      )}
      {phase === "result" && (
        <QuizResult result={getResult()} onRetake={handleStart} />
      )}
    </div>
  );
};

export default Index;
