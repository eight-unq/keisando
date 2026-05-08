"use client";

import { useEffect, useState } from "react";

type Mode = "add" | "sub" | "mul" | "div";

export default function Home() {
  const [mode, setMode] = useState<Mode>("add");
  const [question, setQuestion] = useState("?");
  const [answer, setAnswer] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState("");

  useEffect(() => {
    makeQuestion("add");
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function makeQuestion(selectedMode = mode) {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;

    if (selectedMode === "add") {
      setQuestion(`${a} + ${b} =`);
      setCorrectAnswer(a + b);
    }

    if (selectedMode === "sub") {
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      setQuestion(`${big} - ${small} =`);
      setCorrectAnswer(big - small);
    }

    if (selectedMode === "mul") {
      setQuestion(`${a} × ${b} =`);
      setCorrectAnswer(a * b);
    }

    if (selectedMode === "div") {
      setQuestion(`${a * b} ÷ ${b} =`);
      setCorrectAnswer(a);
    }

    setAnswer("");
  }

  function changeMode(newMode: Mode) {
    setMode(newMode);
    setScore(0);
    setSeconds(0);
    setResult("");
    makeQuestion(newMode);
  }

  function checkAnswer() {
    if (Number(answer) === correctAnswer) {
      setScore((s) => s + 1);
      setResult("正解！");
      makeQuestion();
    } else {
      setResult("ちがう！もう一回！");
    }
  }

  return (
    <main className="min-h-screen bg-indigo-50 text-center p-6">
      <h1 className="text-5xl font-bold mb-6">計算道</h1>

      <div className="mb-6">
        <button onClick={() => changeMode("add")} className="btn">
          足し算九九
        </button>
        <button onClick={() => changeMode("sub")} className="btn">
          引き算九九
        </button>
        <button onClick={() => changeMode("mul")} className="btn">
          かけ算九九
        </button>
        <button onClick={() => changeMode("div")} className="btn">
          割り算九九
        </button>
      </div>

      <div className="text-3xl mb-6">{seconds}秒</div>

      <div className="text-5xl mb-6">
        <span>{question}</span>
        <input
          className="ml-4 w-32 border-2 border-black rounded p-2 text-center"
          type="number"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.preventDefault();
          }}
        />
        <button onClick={checkAnswer} className="btn ml-4">
          答える
        </button>
      </div>

      <div className="text-3xl mb-4">{result}</div>
      <div className="text-2xl">正解: {score}</div>
    </main>
  );
}
