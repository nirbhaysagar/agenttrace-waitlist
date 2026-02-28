import { motion } from "framer-motion";

const capabilities = [
    {
        title: "Deterministic Replay",
        description: "Re-execute any agent run bit-for-bit.",
    },
    {
        title: "State Rewind",
        description: "Restore full runtime state at any execution step.",
    },
    {
        title: "Safe Forking",
        description: "Branch execution into an isolated sandbox.",
    },
    {
        title: "Execution Ledger",
        description: "Immutable audit trail from input to output.",
    },
];

interface CapabilitiesPreviewProps {
    onContinue: () => void;
}

const CapabilitiesPreview = ({ onContinue }: CapabilitiesPreviewProps) => {
    return (
        <div className="max-w-2xl w-full font-mono text-foreground">
            <h2 className="text-xl sm:text-2xl font-display font-900 mb-12 uppercase tracking-tight">
                What AgentTrace gives you
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {capabilities.map((cap, i) => (
                    <div
                        key={i}
                        className="p-6 border border-border/30 bg-card/5 transition-colors hover:border-border/60"
                    >
                        <h3 className="text-[14px] font-black uppercase tracking-[0.3em] mb-2 text-primary/90">
                            {cap.title}
                        </h3>
                        <p className="text-[12px] text-muted-foreground uppercase tracking-[0.15em] leading-relaxed opacity-70">
                            {cap.description}
                        </p>
                    </div>
                ))}
            </div>

            <p className="text-[11px] text-muted-foreground uppercase tracking-[0.25em] mb-12 opacity-40 text-center">
                AgentTrace intercepts time, randomness, LLM calls, and filesystem I/O.
            </p>

            <button
                onClick={onContinue}
                className="w-full py-7 border border-foreground bg-foreground text-background text-[11px] font-black uppercase tracking-[0.4em] hover:bg-transparent hover:text-foreground transition-all"
            >
                Continue to Diagnostics
            </button>
        </div>
    );
};

export default CapabilitiesPreview;
