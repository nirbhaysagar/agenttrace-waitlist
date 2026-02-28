import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import CapabilitiesPreview from "./CapabilitiesPreview";

interface WaitlistFlowProps {
  onClose: () => void;
}

const questions = [
  {
    id: "role",
    question: "Your role",
    type: "single",
    options: [
      "Backend / AI Engineer",
      "Platform / Infrastructure Engineer",
      "Founder / Technical Lead",
      "Researcher",
      "Independent developer",
      "Other"
    ],
  },
  {
    id: "system",
    question: "What type of system are you running?",
    type: "single",
    options: [
      "Production AI agent touching external APIs",
      "Internal automation workflows",
      "Long-running autonomous agent",
      "Experimental / early-stage agent",
      "Not running agents yet"
    ],
  },
  {
    id: "problems",
    question: "What are you trying to solve?",
    type: "multi",
    options: [
      "Non-reproducible production failures",
      "LLM output inconsistency",
      "Debugging multi-step agents",
      "Compliance / audit requirements",
      "Observability gaps",
      "Evaluating determinism approaches"
    ],
  },
  {
    id: "capabilities",
    question: "Which AgentTrace capability is most important to you?",
    type: "single",
    options: [
      "Deterministic replay",
      "State rewind",
      "Safe sandbox for fixes",
      "Execution ledger & audit",
      "All of the above"
    ],
  },
  {
    id: "tier",
    question: "If this solves your reproducibility issues, which tier fits best?",
    type: "single",
    options: [
      "Free / developer use",
      "Team-level deployment",
      "Business-critical system",
      "Enterprise-grade compliance"
    ],
  },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Full name required").max(100),
  email: z.string().trim().email("Invalid corporate email").max(255),
  website: z.string().trim().max(255).optional(),
});

const slideVariants = {
  enter: { opacity: 0, y: 10 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const WaitlistFlow = ({ onClose }: WaitlistFlowProps) => {
  const [step, setStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [contact, setContact] = useState({ name: "", email: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = questions.length + 1; // questions + contact
  const progress = ((step + (showPreview ? 0.5 : 0)) / (totalSteps + 1)) * 100;

  const handleSingleSelect = (questionId: string, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));

    // Trigger preview after "system" (Step 2, which is index 1)
    if (questionId === "system") {
      setTimeout(() => setShowPreview(true), 400);
    } else {
      setTimeout(() => setStep((s) => s + 1), 400);
    }
  };

  const toggleMultiSelect = (questionId: string, option: string) => {
    setAnswers((prev) => {
      const current = prev[questionId] || [];
      const next = current.includes(option)
        ? current.filter((o: string) => o !== option)
        : [...current, option];
      return { ...prev, [questionId]: next };
    });
  };

  const handleNext = () => {
    if (step < questions.length - 1 || (step === questions.length - 1 && questions[step].type === 'multi')) {
      setStep((s) => s + 1);
    }
  };

  const handleSubmit = () => {
    const result = contactSchema.safeParse(contact);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((e) => {
        if (e.path[0]) fieldErrors[e.path[0] as string] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const isQuestionStep = step < questions.length;
  const isContactStep = step === questions.length && !submitted;
  const isConfirmation = submitted;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background flex flex-col font-mono"
    >
      {/* Thin Progress Bar */}
      {!isConfirmation && (
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-border/20">
          <motion.div
            className="h-full bg-foreground/40"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      )}

      {/* Close button */}
      {!isConfirmation && (
        <button
          onClick={onClose}
          className="absolute top-8 right-8 text-muted-foreground hover:text-foreground transition-colors text-[12px] uppercase tracking-[0.2em] z-10"
        >
          [ Close ]
        </button>
      )}

      {/* Step Indicator */}
      {!isConfirmation && step <= questions.length && (
        <div className="absolute top-8 left-8 text-[12px] text-muted-foreground tracking-[0.3em] font-bold">
          0{Math.min(step + 1, totalSteps)} / 0{totalSteps}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {showPreview ? (
            <motion.div
              key="preview"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "linear" }}
              className="max-w-xl w-full"
            >
              <CapabilitiesPreview
                onContinue={() => {
                  setShowPreview(false);
                  setStep(2); // Move to Step 3 (index 2)
                }}
              />
            </motion.div>
          ) : isQuestionStep && (
            <motion.div
              key={`q-${step}`}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "linear" }}
              className="max-w-2xl w-full"
            >
              <h2 className="text-xl sm:text-2xl font-display font-900 mb-12 text-foreground uppercase tracking-tight">
                {questions[step].question}
              </h2>
              <div className="space-y-2">
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      if (questions[step].type === "single") {
                        handleSingleSelect(questions[step].id, option);
                      } else {
                        toggleMultiSelect(questions[step].id, option);
                      }
                    }}
                    className={`w-full p-7 border text-left text-[13px] uppercase tracking-[0.2em] transition-all group flex items-center justify-between ${questions[step].type === "multi"
                      ? (answers[questions[step].id] || []).includes(option)
                        ? "border-foreground bg-foreground/5"
                        : "border-border/30 hover:border-border"
                      : answers[questions[step].id] === option
                        ? "border-foreground bg-foreground/5"
                        : "border-border/30 hover:border-border"
                      }`}
                  >
                    <span>{option}</span>
                    <div className={`w-1 h-1 rounded-full bg-foreground transition-opacity ${(questions[step].type === "single" ? answers[questions[step].id] === option : (answers[questions[step].id] || []).includes(option))
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-20"
                      }`} />
                  </button>
                ))}
              </div>

              {questions[step].type === "multi" && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={handleNext}
                  className="mt-12 w-full py-7 border border-foreground bg-foreground text-background text-[11px] font-black uppercase tracking-[0.4em] hover:bg-transparent hover:text-foreground transition-all"
                >
                  Continue
                </motion.button>
              )}
            </motion.div>
          )}

          {isContactStep && (
            <motion.div
              key="contact"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "linear" }}
              className="max-w-md w-full text-center"
            >
              <div className="mb-12">
                <span className="text-[12px] text-primary uppercase tracking-[0.4em] font-black block mb-4">Verification Layer</span>
                <h2 className="text-2xl sm:text-3xl font-display font-900 text-foreground uppercase tracking-tighter">
                  Identity Confirmation
                </h2>
              </div>

              <div className="space-y-4 text-left">
                <div>
                  <input
                    type="text"
                    placeholder="Full name"
                    value={contact.name}
                    onChange={(e) =>
                      setContact((c) => ({ ...c, name: e.target.value }))
                    }
                    className="w-full bg-muted/20 border border-border/50 rounded-none px-6 py-5 text-[11px] uppercase tracking-[0.2em] text-foreground placeholder:text-muted-foreground/40 font-mono focus:outline-none focus:border-foreground/40 transition-all"
                  />
                  {errors.name && (
                    <p className="text-[11px] text-destructive uppercase tracking-widest mt-2 ml-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Work email address"
                    value={contact.email}
                    onChange={(e) =>
                      setContact((c) => ({ ...c, email: e.target.value }))
                    }
                    className="w-full bg-muted/20 border border-border/50 rounded-none px-6 py-5 text-[11px] uppercase tracking-[0.2em] text-foreground placeholder:text-muted-foreground/40 font-mono focus:outline-none focus:border-foreground/40 transition-all"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-destructive uppercase tracking-widest mt-2 ml-1">{errors.email}</p>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="System URL (optional)"
                  value={contact.website}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, website: e.target.value }))
                  }
                  className="w-full bg-muted/20 border border-border/50 rounded-none px-6 py-5 text-[11px] uppercase tracking-[0.2em] text-foreground placeholder:text-muted-foreground/40 font-mono focus:outline-none focus:border-foreground/40 transition-all"
                />
              </div>

              <motion.button
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                onClick={handleSubmit}
                className="mt-12 w-full py-7 border border-foreground bg-foreground text-background text-[11px] font-black uppercase tracking-[0.4em] hover:bg-transparent hover:text-foreground transition-all"
              >
                Submit Request
              </motion.button>
            </motion.div>
          )}

          {isConfirmation && (
            <motion.div
              key="confirm"
              variants={slideVariants}
              initial="enter"
              animate="center"
              transition={{ duration: 0.5, ease: "linear" }}
              className="max-w-md w-full text-center"
            >
              <div className="flex flex-col items-center gap-12">
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-display font-900 text-foreground uppercase tracking-tight">
                    Thank you.
                  </h2>
                  <p className="text-[12px] text-muted-foreground uppercase tracking-[0.3em] font-medium leading-loose opacity-60">
                    We review each request individually to ensure infrastructure alignment.
                  </p>
                </div>

                <div className="w-12 h-[1px] bg-border/40" />

                <p className="text-[12px] font-mono text-primary/80 uppercase tracking-[0.6em] font-black">
                  Deterministic access requires intent.
                </p>

                <button
                  onClick={onClose}
                  className="mt-8 text-[11px] text-muted-foreground hover:text-foreground uppercase tracking-[0.4em] transition-colors"
                >
                  [ Return to System ]
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default WaitlistFlow;
