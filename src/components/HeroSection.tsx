import { motion } from "framer-motion";
import float1 from "@/assets/float-1.jpg";
import float2 from "@/assets/float-2.jpg";
import float3 from "@/assets/float-3.jpg";
import float4 from "@/assets/float-4.jpg";
import float5 from "@/assets/float-5.jpg";
import float6 from "@/assets/float-6.jpg";

interface HeroSectionProps {
  onJoinClick: () => void;
}

const executionNodes = [
  { id: "init", label: "init", top: "15%", left: "12%", delay: 0 },
  { id: "exec", label: "exec", top: "28%", right: "18%", delay: 0.5 },
  { id: "fail", label: "fail", bottom: "32%", left: "10%", delay: 1 },
  { id: "rewind", label: "rewind", top: "12%", right: "32%", delay: 1.5 },
  { id: "fix", label: "fix", bottom: "18%", right: "15%", delay: 2 },
];

const TerminalVisual = () => {
  const lines = [
    "> agent_init: success",
    "> session_id: trace_4492",
    "> monitoring events...",
    "> event: llm_call_req",
    "> warning: non-deterministic path detected",
    "> capture: state_dump",
    "> error: logic_branch_divergence",
    "> trigger: AgentTrace_catch",
    "> replay_mode: enabled",
    "> rewind: step_12",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 1 }}
      className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-72 h-96 bg-card/20 border border-border/50 rounded-lg p-4 font-mono text-[12px] overflow-hidden backdrop-blur-sm"
    >
      <div className="flex gap-1.5 mb-4">
        <div className="w-2 h-2 rounded-full bg-border" />
        <div className="w-2 h-2 rounded-full bg-border" />
        <div className="w-2 h-2 rounded-full bg-border" />
      </div>
      <div className="space-y-2">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.7] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              repeatDelay: lines.length * 0.4
            }}
            className={line.includes("error") || line.includes("warning") ? "text-primary/80" : "text-muted-foreground"}
          >
            {line}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="w-1.5 h-3 bg-primary/40 inline-block align-middle ml-1"
        />
      </div>
    </motion.div>
  );
};

const HeroSection = ({ onJoinClick }: HeroSectionProps) => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex flex-col bg-grid bg-dot-grid">
      <div className="absolute inset-0 bg-scanline opacity-20" />

      {/* Dynamic Background Light */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[150px] pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded bg-foreground flex items-center justify-center transition-transform group-hover:rotate-90">
            <div className="grid grid-cols-2 gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-background" />
              ))}
            </div>
          </div>
          <span className="text-sm font-mono tracking-tighter font-extrabold text-foreground/90">AGENTTRACE</span>
        </div>
        <div className="flex items-center gap-1">
          {["Manifesto", "Docs", "Compare"].map((item) => (
            <button key={item} className="px-5 py-2 text-[12px] font-mono text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.2em]">
              {item}
            </button>
          ))}
          <button
            onClick={onJoinClick}
            className="ml-4 px-6 py-2.5 text-[12px] font-mono text-primary bg-primary/5 border border-primary/20 rounded hover:bg-primary/10 transition-all uppercase tracking-[0.2em] font-bold"
          >
            Join waitlist
          </button>
        </div>
      </nav>

      <TerminalVisual />

      {/* Execution Nodes & Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <motion.path
          d="M 15% 18% L 35% 15% L 68% 30% L 85% 82%"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {executionNodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute z-10 flex flex-col items-start gap-1.5"
          style={{ top: node.top, left: node.left, right: node.right, bottom: node.bottom }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: node.delay }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ scale: [1, 2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, delay: node.delay }}
            />
            <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.3em] font-medium">
              {node.label}
            </span>
          </div>
        </motion.div>
      ))}

      {/* Center content */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-20 px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="flex flex-col items-center"
        >
          <div className="px-3 py-1 border border-primary/20 bg-primary/5 rounded mb-8">
            <span className="text-[11px] font-mono text-primary uppercase tracking-[0.4em] font-extrabold">Infrastructure Grade</span>
          </div>
          <h1 className="text-[clamp(2.5rem,10vw,8rem)] font-display font-900 leading-[0.85] tracking-tight text-foreground text-center select-none uppercase mb-6 glow-soft">
            AGENT<br /><span className="text-foreground/40 font-mono">TRACE</span>
          </h1>
          <h2 className="text-[clamp(1.2rem,3vw,2.5rem)] font-display font-500 leading-tight tracking-tight text-foreground/80 text-center select-none mb-10 max-w-3xl">
            Deterministic execution for AI agents.
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-xl text-center text-xs sm:text-sm font-body text-muted-foreground leading-loose tracking-wide opacity-80"
        >
          AgentTrace records execution itself, making AI agent failures replayable, rewindable, and safe to debug in production systems.
        </motion.p>
      </div>

      {/* CTA Area */}
      <div className="relative z-20 flex flex-col items-center justify-center pb-20 gap-6">
        <motion.button
          onClick={onJoinClick}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.02, backgroundColor: "hsl(var(--foreground))" }}
          whileTap={{ scale: 0.98 }}
          className="px-16 py-6 rounded-md bg-foreground text-background font-mono font-black text-[14px] tracking-[0.4em] uppercase transition-all shadow-2xl hover:shadow-primary/10"
        >
          Request access
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.6 }}
          className="flex gap-8 text-[11px] font-mono text-muted-foreground uppercase tracking-[0.25em]"
        >
          <span>built for production</span>
          <span className="text-primary/50 opacity-50">/</span>
          <span>compliance ready</span>
          <span className="text-primary/50 opacity-50">/</span>
          <span>zero marketing</span>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 flex items-center justify-between px-8 py-6 border-t border-border/10">
        <div className="flex items-center gap-6 text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-primary" />
            <span>System Status: Optimal</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-mono text-muted-foreground uppercase tracking-widest opacity-50">
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-[1px] h-6 bg-muted-foreground/30"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
