import { motion } from "framer-motion";
import { CheckCircle2, History, GitFork, BookOpen, AlertCircle } from "lucide-react";

const ScenarioTerminal = () => {
    return (
        <div className="w-full bg-[#0a0a0b] border border-border/40 rounded-lg overflow-hidden font-mono text-[11px] shadow-2xl">
            <div className="bg-muted/10 px-4 py-2 border-b border-border/20 flex items-center gap-3">
                <span className="text-muted-foreground opacity-50">&gt;_ production / worker-node-04</span>
            </div>
            <div className="p-6 space-y-2 opacity-80">
                <div className="flex gap-4">
                    <span className="text-muted-foreground/40 shrink-0">14:02:01.32</span>
                    <span className="text-foreground/60">[info] Connecting to travel API...</span>
                </div>
                <div className="flex gap-4">
                    <span className="text-muted-foreground/40 shrink-0">14:02:01.45</span>
                    <span className="text-foreground/60">[info] Received prompt: "Find flights to NYC"</span>
                </div>
                <div className="flex gap-4">
                    <span className="text-muted-foreground/40 shrink-0">14:02:02.10</span>
                    <span className="text-blue-400">[exec] Tool call triggered: book_flight(qty=50)</span>
                </div>
                <div className="mt-4 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded flex items-center gap-3 text-red-400 font-bold">
                    <AlertCircle className="w-3 h-3" />
                    <span>Fatal Error: Billing limit exceeded on API key</span>
                </div>
                <div className="flex gap-4 mt-2">
                    <span className="text-muted-foreground/40 shrink-0">14:02:02.15</span>
                    <span className="text-muted-foreground/60">[warn] Agent loop forcefully terminated.</span>
                </div>
            </div>
        </div>
    );
};

const TelemetryChart = () => {
    return (
        <div className="w-full h-32 relative bg-card/5 border border-border/20 rounded overflow-hidden mt-8">
            <svg className="absolute inset-0 w-full h-full opacity-30">
                <motion.path
                    d="M 0 80 Q 50 20 100 70 T 200 40 T 300 90 T 400 30 T 500 60 T 600 20 T 700 80 T 800 50 L 800 120 L 0 120 Z"
                    fill="url(#gradient)"
                    stroke="hsl(var(--primary))"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                />
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute top-2 left-3 flex gap-4">
                <div className="flex flex-col">
                    <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">Latency</span>
                    <span className="text-[12px] font-mono text-primary">124ms</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">Control Flow</span>
                    <span className="text-[12px] font-mono text-foreground/70 tracking-tighter italic">Divergent_Branch_A</span>
                </div>
            </div>
            <div className="absolute top-0 right-0 p-2 flex gap-1">
                {[...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-1 h-3 bg-primary/20"
                        animate={{ scaleY: [1, 2, 1], opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 1 + i * 0.2, repeat: Infinity }}
                    />
                ))}
            </div>
        </div>
    );
};

const ExecutionVisual = () => {
    return (
        <div className="max-w-xl mx-auto mt-16 p-6 border border-border/30 bg-card/5 rounded flex flex-col gap-6 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-[0.05]">
                <div className="text-[60px] font-mono select-none font-black tracking-tighter">REPLAY</div>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[14px] font-mono text-foreground uppercase tracking-[0.3em] font-black">Trace_Buffer_0x4F</span>
            </div>
            <div className="space-y-3">
                {[
                    { label: "Capture", progress: 100, color: "bg-muted" },
                    { label: "Index", progress: 100, color: "bg-muted" },
                    { label: "Sync", progress: 65, color: "bg-primary" },
                    { label: "Replay", progress: 0, color: "bg-muted" },
                ].map((bar, i) => (
                    <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-[12px] font-mono uppercase tracking-[0.2em] font-black text-foreground">
                            <span>{bar.label}</span>
                            <span>{bar.progress}%</span>
                        </div>
                        <div className="h-1 w-full bg-border/20 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${bar.progress}%` }}
                                transition={{ duration: 1, delay: i * 0.2 }}
                                className={`h-full ${bar.color} opacity-60`}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-4">
                <span className="text-[12px] font-mono text-foreground/60 font-black tracking-widest">00:00:24:12</span>
                <div className="flex gap-2">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-3 h-[1px] bg-primary/30" />
                    ))}
                </div>
            </div>
        </div>
    );
};

const InfoSections = () => {
    return (
        <div className="bg-background text-foreground font-body pb-32">
            {/* Section 1: The Problem */}
            <section className="py-32 px-8 border-t border-border bg-grid bg-dot-grid relative">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
                <div className="max-w-4xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-primary font-mono text-[12px] uppercase tracking-[0.4em] font-extrabold">01 // Problem</span>
                            <div className="h-[1px] flex-1 bg-primary/20" />
                        </div>

                        <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-display font-900 leading-[0.85] tracking-tighter mb-12 uppercase">
                            An agent booked 50 flights. <br /><span className="text-foreground/40 font-mono">You have no idea why.</span>
                        </h2>

                        <div className="grid lg:grid-cols-2 gap-16 items-start">
                            <div className="space-y-10">
                                <div className="space-y-6">
                                    <p className="text-foreground text-lg sm:text-xl font-body leading-relaxed max-w-lg tracking-wide">
                                        Traditional logs only tell you <span className="font-mono font-black underline decoration-primary/30 underline-offset-4">what</span> happened.
                                    </p>
                                    <p className="text-muted-foreground text-base sm:text-lg font-mono leading-relaxed max-w-lg tracking-tight">
                                        AgentTrace gives you the entire deterministic context to discover <span className="text-foreground font-black">why</span>, immediately.
                                    </p>
                                </div>
                                <div className="grid gap-3">
                                    {[
                                        "REPLAY INTERCEPTED INPUTS",
                                        "SPOOF TIME & RANDOMNESS",
                                        "REWIND TO PRE-FAILURE STATE",
                                        "ISOLATE DIVERGENT BRANCHES"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 text-[12px] font-mono uppercase tracking-[0.2em] text-foreground/80 border border-border/20 bg-card/5 px-6 py-4 rounded group hover:border-primary/40 transition-all">
                                            <div className="w-1.5 h-[1px] bg-primary/40 group-hover:w-3 transition-all" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col gap-8">
                                <ScenarioTerminal />
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 border border-border/30 bg-card/5">
                                        <span className="block text-[10px] text-muted-foreground uppercase mb-2">Drift Detected</span>
                                        <span className="font-mono text-primary text-lg">0.00000ms</span>
                                    </div>
                                    <div className="p-4 border border-border/30 bg-card/5">
                                        <span className="block text-[10px] text-muted-foreground uppercase mb-2">Logic Fidelity</span>
                                        <span className="font-mono text-foreground text-lg">100.000%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Section 2: What AgentTrace Does */}
            <section className="py-32 px-8 border-t border-border relative">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-primary font-mono text-[12px] uppercase tracking-[0.4em] font-extrabold">02 // Solution</span>
                            <div className="h-[1px] flex-1 bg-primary/20" />
                        </div>
                        <h2 className="text-[clamp(2rem,5vw,4rem)] font-display font-800 leading-[1] tracking-tighter uppercase mb-4">
                            AgentTrace makes execution <br /><span className="text-foreground/40 font-mono">reproducible.</span>
                        </h2>
                        <p className="text-[12px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
                            A new control layer for autonomous systems.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
                        {[
                            {
                                label: "CORE PRIMITIVE",
                                title: "Deterministic Replay",
                                desc: "Re-execute any agent run with identical inputs, timing, and side effects.",
                                icon: History
                            },
                            {
                                label: "TEMPORAL CONTROL",
                                title: "State Rewind",
                                desc: "Restore full runtime state at any execution step.",
                                icon: BookOpen
                            },
                            {
                                label: "SAFETY BOUNDARY",
                                title: "Safe Forking",
                                desc: "Fork execution into a sandboxed branch without production side effects.",
                                icon: GitFork
                            },
                            {
                                label: "AUDIT LAYER",
                                title: "Execution Ledger",
                                desc: "Immutable execution ledger with full input-to-output lineage.",
                                icon: CheckCircle2
                            },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group p-8 border border-border/50 bg-card/10 hover:border-primary/40 transition-colors duration-300 flex flex-col gap-4 relative overflow-hidden"
                            >
                                <span className="text-[11px] font-mono text-primary uppercase tracking-[0.3em] font-bold">
                                    {card.label}
                                </span>

                                <div className="flex flex-col gap-4">
                                    <h3 className="font-mono text-[13px] uppercase tracking-[0.3em] font-black text-foreground">
                                        {card.title}
                                    </h3>

                                    <div className="h-[1px] w-8 bg-primary/20 group-hover:w-12 transition-all duration-500" />

                                    <p className="text-[14px] text-foreground/90 leading-relaxed tracking-wide h-20">
                                        {card.desc}
                                    </p>
                                </div>

                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <card.icon className="w-6 h-6 rotate-[-10deg]" />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="relative pt-24 border-t border-border/20">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/[0.02] blur-[150px] -z-10" />
                        <div className="max-w-4xl mx-auto text-center mb-24">
                            <h3 className="font-mono text-[14px] uppercase tracking-[0.8em] text-primary/80 mb-12 font-extrabold">
                                Execution Lifecycle
                            </h3>
                            <div className="relative flex flex-col md:flex-row items-start justify-between gap-12 md:gap-8 max-w-5xl mx-auto group/workflow">
                                {/* Connection Line */}
                                <div className="absolute top-12 left-0 w-full h-[1px] bg-primary/10 hidden md:block -z-10 overflow-hidden">
                                    <motion.div
                                        className="w-full h-full bg-primary/40"
                                        animate={{ x: ["-100%", "100%"] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    />
                                </div>

                                {[
                                    { label: "Record", desc: "Real-time execution capture" },
                                    { label: "Replay", desc: "Bit-for-bit deterministic run" },
                                    { label: "Rewind", desc: "Instant state restoration" },
                                    { label: "Fork", desc: "Isolated production debugging" }
                                ].map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex flex-col items-center gap-10 bg-background/50 backdrop-blur-sm px-6 py-4 rounded-xl group/step flex-1"
                                    >
                                        <div className="relative">
                                            <motion.div
                                                animate={{
                                                    rotate: [0, 90, 180, 270, 360],
                                                    borderColor: ["hsl(var(--border))", "hsl(var(--primary)/0.5)", "hsl(var(--border))"]
                                                }}
                                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                                className="w-24 h-24 rounded-2xl border border-border group-hover/step:border-primary/60 flex items-center justify-center transition-all bg-card/10 relative overflow-hidden shadow-2xl"
                                            >
                                                <div className="absolute inset-0 bg-scanline opacity-10" />
                                                <div className="w-3 h-3 bg-primary group-hover/step:scale-150 transition-transform shadow-[0_0_15px_hsl(var(--primary)/0.8)] z-10" />

                                                {/* Corner Accents */}
                                                <div className="absolute top-2 left-2 w-1 h-1 bg-primary/20" />
                                                <div className="absolute top-2 right-2 w-1 h-1 bg-primary/20" />
                                                <div className="absolute bottom-2 left-2 w-1 h-1 bg-primary/20" />
                                                <div className="absolute bottom-2 right-2 w-1 h-1 bg-primary/20" />
                                            </motion.div>

                                            {/* Step Number Badge */}
                                            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full border border-primary/20 bg-background flex items-center justify-center font-mono text-[12px] text-primary/60 font-bold shadow-lg">
                                                0{i + 1}
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center gap-4">
                                            <span className="font-mono text-[16px] xl:text-[18px] uppercase tracking-[0.6em] font-black text-foreground group-hover/step:text-primary transition-colors">
                                                {step.label}
                                            </span>
                                            <p className="text-[14px] text-muted-foreground uppercase tracking-[0.2em] font-medium text-center leading-relaxed max-w-[200px] opacity-80 group-hover/step:opacity-100 transition-opacity">
                                                {step.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="max-w-3xl mx-auto">
                            <ExecutionVisual />
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 4: Who It's For */}
            <section className="py-32 px-8 border-t border-border">
                <div className="max-w-5xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary font-mono text-[12px] uppercase tracking-[0.4em] font-bold">04 // Target</span>
                                <div className="h-[1px] flex-1 bg-primary/20" />
                            </div>
                            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-display font-800 leading-[0.9] tracking-tighter uppercase mb-8">
                                Built for <br /><span className="text-foreground/40">production agent teams.</span>
                            </h2>
                            <div className="px-4 py-4 border-l-2 border-primary/40 bg-primary/5 rounded-r">
                                <p className="text-[12px] font-mono text-primary/80 uppercase tracking-[0.4em] flex items-center gap-3">
                                    <AlertCircle className="w-4 h-4" />
                                    Strictly for deployment safety.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {[
                                { title: "Workflows", text: "Autonomous workflows touching real systems" },
                                { title: "Duration", text: "Long-running, continuous agent loops" },
                                { title: "Architecture", text: "Infrastructure & platform reliability teams" },
                                { title: "Risk", text: "Compliance-sensitive & regulated environments" }
                            ].map((item, i) => (
                                <div key={i} className="p-6 border border-border/60 bg-card/10 hover:bg-card/20 transition-colors">
                                    <span className="block text-[12px] font-mono text-primary uppercase tracking-[0.3em] mb-3">{item.title}</span>
                                    <span className="text-base font-body text-foreground leading-relaxed tracking-wide">{item.text}</span>
                                </div>
                            ))}
                            <div className="pt-8 opacity-40">
                                <p className="text-[11px] font-mono text-center uppercase tracking-widest">
                                    Not for prompt experimentation.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default InfoSections;
