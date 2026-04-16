import { useState } from "react";
import { PrimaryButton } from "../../Components/PrimaryButton";

export default function QuizForm({ item }) {
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");

  const questions = {
    wallet: [
      {
        q: "What is the color of your wallet?",
        key: "color",
        options: ["Black", "Brown", "Dark Green", "Blue"],
        correct: "Dark Green",
      },
      {
        q: "What type of wallet is it?",
        key: "type",
        options: ["Bi-fold", "Tri-fold", "Card Holder", "Zipper Wallet"],
        correct: "Bi-fold",
      },
      {
        q: "What material is your wallet made of?",
        key: "material",
        options: ["Leather", "Fabric", "Synthetic", "Plastic"],
        correct: "Leather",
      },
      {
        q: "What item is inside your wallet?",
        key: "details",
        options: ["PAN Card", "Cash only", "Photos", "No items"],
        correct: "PAN Card",
      },
    ],
  };

  const handleSelect = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const allAnswered =
    questions[item].length === Object.keys(answers).length;

  const handleSubmit = () => {
    const currentQuestions = questions[item];

    const allCorrect = currentQuestions.every(
      (q) => answers[q.key] === q.correct
    );

    if (!allAnswered) return;

    if (allCorrect) {
      setShowResult(true);
      setError("");
    } else {
      setError("Verification failed. Please try again.");
    }
  };

  return (
    <div className="space-y-8 text-left relative">

      {questions[item].map((q, i) => (
        <div key={i} className="space-y-3">
          
          <label className="text-sm text-text-secondary">
            {q.q}
          </label>

          <div className="grid grid-cols-2 gap-3">
            {q.options.map((opt, idx) => {
              const isSelected = answers[q.key] === opt;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(q.key, opt)}
                  className={`
                    p-3 rounded-lg border text-sm transition-all duration-200
                    
                    ${
                      isSelected
                        ? "bg-amber-500 text-white border-primary"
                        : "bg-[#111827] border-white/10 text-white hover:border-white/30"
                    }
                  `}
                >
                  {opt}
                </button>
              );
            })}
          </div>

        </div>
      ))}

      {/* Error */}
      {error && (
        <div className="text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="pt-4">
        <PrimaryButton
          onClick={handleSubmit}
          className={!allAnswered ? "opacity-50 cursor-not-allowed" : ""}
        >
          Verify
        </PrimaryButton>
      </div>

      {/* RESULT MODAL */}
      {showResult && (
        <div className="fixed inset-0 text-white bg-black/70 flex items-center justify-center z-50">
          
          <div className="
            bg-[#111827] border border-white/10
            rounded-2xl p-8 w-[90%] max-w-md
            text-center space-y-4
          ">
            
            <h2 className="text-xl font-semibold text-white">
              Item Located
            </h2>

            <p className="text-text-secondary text-sm">
              Your wallet has been verified successfully.
            </p>

            <div className="text-primary font-medium text-lg">
              Sector 4 • Help Desk Counter B
            </div>

            <button
              onClick={() => setShowResult(false)}
              className="mt-4 px-5 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}