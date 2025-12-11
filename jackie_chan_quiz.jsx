import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const questions = [
  {
    q: "Wanneer is Jackie Chan geboren?",
    options: ["1954", "1962", "1948", "1959"],
    answer: "1954",
  },
  {
    q: "Waar woont Jackie Chan voornamelijk?",
    options: ["Tokyo", "Kowloon Tong", "Beijing", "Los Angeles"],
    answer: "Kowloon Tong",
  },
  {
    q: "Wat maakt Jackie Chan bijzonder?",
    options: [
      "Hij is vooral zanger",
      "Hij staat bekend om komische kungfu-films en eigen stunts",
      "Hij is een chefkok",
      "Hij is enkel producer"
    ],
    answer: "Hij staat bekend om komische kungfu-films en eigen stunts",
  },
  {
    q: "Hoe heten Jackie Chan's ouders?",
    options: [
      "Bruce en Mei Chan",
      "Charles en Lee-Lee Chan",
      "Wong en Lin Chan",
      "Jack en Hana Chan"
    ],
    answer: "Charles en Lee-Lee Chan",
  },
  {
    q: "Wie zijn Jackie Chan's kinderen?",
    options: [
      "Jaycee Chan en Etta Ng",
      "Bruce Chan en Lila Chan",
      "Sam Chan en Ruby Chan",
      "Tony Chan en Mei Chan"
    ],
    answer: "Jaycee Chan en Etta Ng",
  },
];

export default function JackieChanQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const handleSelect = (option) => {
    setSelected(option);
    if (option === questions[step].answer) setScore(score + 1);
    setTimeout(() => {
      setSelected(null);
      setStep(step + 1);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-700 p-6 text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl"
      >
        <Card className="bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl rounded-2xl p-4">
          <CardContent>
            {step < questions.length ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h1 className="text-2xl font-bold mb-4 text-center">
                  Vraag {step + 1}
                </h1>
                <p className="text-lg mb-6 text-center">{questions[step].q}</p>
                <div className="grid gap-3">
                  {questions[step].options.map((opt) => (
                    <Button
                      key={opt}
                      onClick={() => handleSelect(opt)}
                      className={`w-full py-3 rounded-xl transition-all ${
                        selected === opt
                          ? opt === questions[step].answer
                            ? "bg-green-500"
                            : "bg-red-500"
                          : "bg-white text-black hover:bg-gray-200"
                      }`}
                    >
                      {opt}
                    </Button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                <h1 className="text-3xl font-bold text-center mb-4">Klaar!</h1>
                <p className="text-center text-xl mb-6">
                  Je score: {score} / {questions.length}
                </p>
                <Button
                  onClick={() => {
                    setStep(0);
                    setScore(0);
                  }}
                  className="w-full bg-white text-black rounded-xl py-3 hover:bg-gray-200"
                >
                  Opnieuw spelen
                </Button>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
