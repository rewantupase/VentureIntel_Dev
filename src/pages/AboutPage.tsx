import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShieldCheck, Users, Target, Search, Zap } from "lucide-react";

const AUDIENCE = [
  {
    num: "01",
    title: "ANGEL INVESTORS",
    body: "A FAST, COMPREHENSIVE FIRST READ ON A COMPANY BEFORE FOUNDER CALLS.",
    icon: Sparkles,
  },
  {
    num: "02",
    title: "VENTURE CAPITALISTS",
    body: "A CONSISTENT RESEARCH BASELINE AND COMPETITIVE MAP BEFORE DEEP PARTNER DILIGENCE.",
    icon: Target,
  },
  {
    num: "03",
    title: "FOUNDERS & EXECS",
    body: "A CLEAR VIEW OF HOW YOUR COMPANY'S WEB FOOTPRINT READS FROM THE OUTSIDE.",
    icon: Users,
  },
  {
    num: "04",
    title: "ANALYSTS & DILIGENCE",
    body: "STRUCTURED, SOURCE-LINKED DOSSIERS INSTEAD OF 30 SCATTERED BROWSER TABS.",
    icon: Search,
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24 text-left bg-[#09090B]">
      {/* Hero Header */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8 mb-20 border-b-2 border-[#3F3F46] pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <Zap className="w-4 h-4 fill-[#DFE104]" />
            <span>ABOUT VENTUREINTEL SYSTEM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88] mb-6">
            BUILT FOR THE HOUR <br />
            <span className="text-[#DFE104]">BEFORE THE PITCH.</span>
          </h1>

          <p className="text-[#A1A1AA] text-lg md:text-2xl font-medium uppercase leading-tight max-w-4xl">
            MOST STARTUP RESEARCH STILL MEANS DOZENS OF OPEN TABS, FRAGMENTED NOTES, AND A MEETING IN 20 MINUTES. VENTUREINTEL COMPRESSES THAT CHAOS INTO A SINGLE, STRUCTURED INTELLIGENCE DOSSIER — BUILT FROM VERIFIED PUBLIC WEB EVIDENCE.
          </p>
        </motion.div>
      </section>

      {/* Target Audience Section */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8 mb-20 border-b-2 border-[#3F3F46] pb-16">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-none mb-3">
            WHO VENTUREINTEL IS FOR
          </h2>
          <p className="text-xs font-mono text-[#A1A1AA] uppercase">
            // DESIGNED FOR HIGH-VELOCITY DECISION MAKERS.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {AUDIENCE.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="kinetic-card-invert p-8 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 bg-[#27272A] border-2 border-[#3F3F46] flex items-center justify-center group-hover:bg-transparent group-hover:border-black transition-colors">
                      <Icon className="w-5 h-5 text-[#DFE104] group-hover:text-black transition-colors" />
                    </div>
                    <span className="text-xs font-mono font-extrabold text-[#DFE104] group-hover:text-black transition-colors">
                      {a.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA] group-hover:text-black uppercase mb-3 transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] group-hover:text-black font-medium leading-relaxed uppercase transition-colors">
                    {a.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Principles Section */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-10 bg-[#27272A] border-2 border-[#3F3F46]"
          >
            <h2 className="text-3xl font-extrabold text-[#FAFAFA] uppercase tracking-tight mb-4">
              WHAT VENTUREINTEL IS NOT
            </h2>
            <p className="text-[#A1A1AA] text-base md:text-lg font-medium leading-relaxed uppercase mb-6">
              VENTUREINTEL DOES NOT ISSUE SPECULATIVE DEAL SCORES OR HALLUCINATE FINANCIAL FORECASTS. IT ORGANIZES WHAT IS PUBLICLY KNOWABLE ABOUT A TARGET COMPANY AND EXPLICITLY CITES SOURCE URLS — KEEPING JUDGMENT FIRMLY WITH THE HUMAN INVESTOR.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DFE104] uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>100% DETERMINISTIC FACT VERIFICATION</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-8 md:p-10 bg-[#27272A] border-2 border-[#DFE104] flex flex-col justify-between"
          >
            <div>
              <h2 className="text-3xl font-extrabold text-[#FAFAFA] uppercase tracking-tight mb-4">
                EXPLORE THE ARCHITECTURE
              </h2>
              <p className="text-[#FAFAFA] text-base md:text-lg font-medium leading-relaxed uppercase mb-8">
                UNDERSTAND HOW OUR MULTI-AGENT SWARM OPERATES ACROSS HARVESTING, HYBRID RETRIEVAL, AND LANGGRAPH CHECKPOINTING.
              </p>
            </div>
            <Link
              to="/methodology"
              className="btn-kinetic-primary px-8 py-4 text-sm inline-flex items-center gap-3 w-fit"
            >
              <span>EXPLORE FULL ARCHITECTURE</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
