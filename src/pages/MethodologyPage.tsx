import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Cpu,
  ShieldCheck,
  Zap,
  GitMerge,
  Info
} from "lucide-react";

interface PipelineNode {
  id: string;
  step: string;
  name: string;
  role: string;
  color: string;
  details: string;
  inputs: string;
  outputs: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "user",
    step: "01",
    name: "USER QUERY",
    role: "Target Company Intent",
    color: "#DFE104",
    details: "User submits target company name (e.g., 'Duolingo', 'Stripe') via React frontend console.",
    inputs: "Company Name String",
    outputs: "HTTP POST Request payload",
  },
  {
    id: "react",
    step: "02",
    name: "REACT FRONTEND",
    role: "State & Progress Sync",
    color: "#DFE104",
    details: "Renders real-time research console, manages elapsed progress ticker, and handles API errors.",
    inputs: "User UI Event",
    outputs: "JSON API Request payload",
  },
  {
    id: "fastapi",
    step: "03",
    name: "FASTAPI BACKEND",
    role: "API Gateway & Router",
    color: "#DFE104",
    details: "Validates input parameters, authenticates requests, and dispatches research jobs.",
    inputs: "HTTP POST /analyze",
    outputs: "Async Task Execution ID",
  },
  {
    id: "celery",
    step: "04",
    name: "REDIS / CELERY",
    role: "Async Worker Queue",
    color: "#DFE104",
    details: "Manages background execution queue to ensure non-blocking concurrent research tasks.",
    inputs: "Task Broker Job Payload",
    outputs: "Distributed Worker Process",
  },
  {
    id: "langgraph",
    step: "05",
    name: "LANGGRAPH ORCHESTRATOR",
    role: "Stateful Agent Graph",
    color: "#DFE104",
    details: "Orchestrates multi-agent state graph transitions, node execution, and checkpoint persistence.",
    inputs: "Research Job Context State",
    outputs: "Agent Node Action Directives",
  },
  {
    id: "evidence",
    step: "06",
    name: "MULTI-SOURCE HARVESTER",
    role: "Parallel Search & Scrape",
    color: "#DFE104",
    details: "Queries Tavily, Brave Search, NewsAPI, GitHub, Reddit, and Firecrawl simultaneously.",
    inputs: "Target Search Queries",
    outputs: "Raw Unstructured HTML/Text",
  },
  {
    id: "agents",
    step: "07",
    name: "PARALLEL AGENTS SWARM",
    role: "Specialized Analysis",
    color: "#DFE104",
    details: "Deploys Research Agent, Competitor Agent, and Risk Agent operating concurrently.",
    inputs: "Cleaned Web Documents",
    outputs: "Structured Domain Signals",
  },
  {
    id: "retrieval",
    step: "08",
    name: "HYBRID RETRIEVAL (RRF)",
    role: "Vector + BM25 Fusion",
    color: "#DFE104",
    details: "Combines dense vector similarity (ChromaDB) with exact BM25 keyword matching via RRF.",
    inputs: "BGE-M3 Embeddings + Tokens",
    outputs: "Ranked Evidence Fragments",
  },
  {
    id: "competitor",
    step: "09",
    name: "COMPETITOR DISCOVERY",
    role: "Substitutes & Landscape",
    color: "#DFE104",
    details: "Identifies direct competitors, indirect substitutes, and market category overlap.",
    inputs: "Product & Market Evidence",
    outputs: "Competitive Matrix Structure",
  },
  {
    id: "verification",
    step: "10",
    name: "DETERMINISTIC VERIFIER",
    role: "RapidFuzz Fact Check",
    color: "#DFE104",
    details: "Executes string distance and ratio validation against source text to eliminate LLM hallucinations.",
    inputs: "Extracted Facts vs Sources",
    outputs: "Verified Fact Dossier",
  },
  {
    id: "report",
    step: "11",
    name: "REPORT GENERATOR",
    role: "PDF & Dossier Synthesis",
    color: "#DFE104",
    details: "Renders structured JSON report, generates Jinja2/WeasyPrint PDF, and provides interactive Q&A.",
    inputs: "Verified Fact Dossier",
    outputs: "Investor PDF + Report UI",
  },
];

export default function MethodologyPage() {
  const [activeNode, setActiveNode] = useState<PipelineNode | null>(PIPELINE_NODES[4]);

  return (
    <div className="pt-28 md:pt-36 pb-24 text-left bg-[#09090B]">
      {/* Page Header */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8 mb-16 border-b-2 border-[#3F3F46] pb-12">
        <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
          <Zap className="w-4 h-4 fill-[#DFE104]" />
          <span>SYSTEM ARCHITECTURE SPECIFICATION</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88] mb-6">
          THE VENTUREINTEL <br />
          <span className="text-[#DFE104]">SYSTEM ARCHITECTURE</span>
        </h1>

        <p className="text-[#A1A1AA] text-lg md:text-xl font-medium uppercase leading-tight max-w-4xl mb-8">
          VENTUREINTEL IS ENGINEERED AS A STATEFUL, MULTI-AGENT INTELLIGENCE GRAPH. RATHER THAN RELYING ON SINGLE-PASS PROMPTS, IT ORCHESTRATES PARALLEL SEARCH STREAMS, HYBRID RETRIEVAL, AND DETERMINISTIC VERIFICATION.
        </p>

        <div className="p-5 bg-[#27272A] border-2 border-[#3F3F46] flex items-start gap-4 text-xs font-mono text-[#FAFAFA] max-w-5xl uppercase">
          <Info className="w-5 h-5 text-[#DFE104] shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold text-[#DFE104] block mb-1">// ARCHITECTURE CREDIBILITY NOTICE</span>
            THIS PAGE DOCUMENTS THE PRODUCTION SYSTEM ARCHITECTURE REPRESENTED IN THE REPOSITORY. THE DEPLOYED ENGINE PROVIDES STREAMLINED REAL-TIME EXTRACTION WHILE MAINTAINING STRICT DETERMINISTIC FACT-CHECKING STANDARDS.
          </div>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE 11-STAGE PIPELINE ARCHITECTURE MAP */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8 mb-24 border-b-2 border-[#3F3F46] pb-16">
        <div className="mb-10 max-w-4xl">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-none mb-3">
            11-STAGE DISTRIBUTED INTELLIGENCE PIPELINE
          </h2>
          <p className="text-xs font-mono text-[#A1A1AA] uppercase">
            // CLICK OR HOVER ANY PIPELINE NODE TO INSPECT OPERATIONAL ROLES, INPUT SCHEMAS, AND OUTPUT DIRECTIVES.
          </p>
        </div>

        {/* Pipeline Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
          {PIPELINE_NODES.map((node) => {
            const isActive = activeNode?.id === node.id;
            return (
              <button
                key={node.id}
                onClick={() => setActiveNode(node)}
                onMouseEnter={() => setActiveNode(node)}
                className={`p-4 border-2 text-left transition-all uppercase cursor-pointer ${
                  isActive
                    ? "bg-[#DFE104] border-[#DFE104] text-black"
                    : "bg-[#09090B] border-[#3F3F46] text-[#FAFAFA] hover:border-[#DFE104]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-extrabold ${isActive ? "text-black" : "text-[#DFE104]"}`}>
                    {node.step}
                  </span>
                  <span className={`w-2 h-2 ${isActive ? "bg-black" : "bg-[#DFE104]"}`} />
                </div>
                <div className="text-sm font-extrabold tracking-tight truncate mb-1">
                  {node.name}
                </div>
                <div className={`text-[10px] font-mono font-bold truncate ${isActive ? "text-black/80" : "text-[#A1A1AA]"}`}>
                  {node.role}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Node Detail Card */}
        <AnimatePresence mode="wait">
          {activeNode && (
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="p-8 bg-[#09090B] border-2 border-[#DFE104] grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono font-extrabold px-3 py-1 bg-[#DFE104] text-black uppercase border border-black">
                    STAGE {activeNode.step}
                  </span>
                  <h3 className="text-2xl md:text-4xl font-extrabold uppercase text-[#FAFAFA] tracking-tight">
                    {activeNode.name}
                  </h3>
                </div>
                <p className="text-[#FAFAFA] text-base md:text-lg font-medium leading-relaxed uppercase mb-4">
                  {activeNode.details}
                </p>
              </div>

              <div className="p-5 bg-[#27272A] border-2 border-[#3F3F46] flex flex-col justify-between text-xs font-mono uppercase space-y-4">
                <div>
                  <span className="text-[#DFE104] font-bold block mb-1">// INPUT SCHEMA</span>
                  <span className="text-[#FAFAFA] font-extrabold">{activeNode.inputs}</span>
                </div>
                <div className="pt-3 border-t border-[#3F3F46]">
                  <span className="text-[#DFE104] font-bold block mb-1">// OUTPUT DIRECTIVE</span>
                  <span className="text-[#FAFAFA] font-extrabold">{activeNode.outputs}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 2: MULTI-SOURCE COLLECTION STREAMS */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8 mb-24 border-b-2 border-[#3F3F46] pb-16">
        <div className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <Database className="w-4 h-4 text-[#DFE104]" />
            <span>PARALLEL SOURCE HARVESTING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] uppercase tracking-tighter mb-4">
            MULTI-SOURCE EVIDENCE HARVESTING
          </h2>
          <p className="text-[#A1A1AA] text-base md:text-lg font-medium uppercase">
            VENTUREINTEL HARVESTS EVIDENCE ACROSS 6 INDEPENDENT PUBLIC CHANNELS TO PREVENT SINGLE-SOURCE BIAS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 bg-[#27272A] border-2 border-[#3F3F46]">
            <div className="text-xs font-mono font-bold text-[#DFE104] uppercase mb-4">// INDEXED SOURCES</div>
            <ul className="text-sm text-[#FAFAFA] space-y-3 font-mono font-bold uppercase">
              <li className="flex items-center gap-3">✓ TAVILY SEARCH ENGINE</li>
              <li className="flex items-center gap-3">✓ BRAVE SEARCH INDEX</li>
              <li className="flex items-center gap-3">✓ NEWSAPI MEDIA FEED</li>
              <li className="flex items-center gap-3">✓ GITHUB DEV FOOTPRINT</li>
              <li className="flex items-center gap-3">✓ REDDIT COMMUNITY PULSE</li>
              <li className="flex items-center gap-3">✓ CRAWL4AI DEEP SCRAPER</li>
            </ul>
          </div>

          <div className="p-8 bg-[#27272A] border-2 border-[#3F3F46] flex flex-col justify-center items-center text-center">
            <div className="w-14 h-14 bg-[#DFE104] text-black font-extrabold flex items-center justify-center mb-4 border-2 border-black">
              <Cpu className="w-8 h-8 text-black" />
            </div>
            <div className="text-lg font-extrabold text-[#FAFAFA] uppercase mb-1">BGE-M3 EMBEDDER</div>
            <div className="text-xs text-[#DFE104] font-mono font-bold uppercase">1024-DIM DENSE VECTORIZATION</div>
          </div>

          <div className="p-8 bg-[#27272A] border-2 border-[#3F3F46] flex flex-col justify-center items-center text-center">
            <div className="w-14 h-14 bg-[#DFE104] text-black font-extrabold flex items-center justify-center mb-4 border-2 border-black">
              <Database className="w-8 h-8 text-black" />
            </div>
            <div className="text-lg font-extrabold text-[#FAFAFA] uppercase mb-1">CHROMADB VECTOR STORE</div>
            <div className="text-xs text-[#DFE104] font-mono font-bold uppercase">PERSISTENT SEMANTIC INDEX</div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PARALLEL AGENT SWARM */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8 mb-24 border-b-2 border-[#3F3F46] pb-16">
        <div className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <GitMerge className="w-4 h-4 text-[#DFE104]" />
            <span>PARALLEL WORKLOAD DISTRIBUTION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] uppercase tracking-tighter mb-4">
            PARALLEL MULTI-AGENT REASONING SWARM
          </h2>
          <p className="text-[#A1A1AA] text-base md:text-lg font-medium uppercase">
            WORK IS DISTRIBUTED ACROSS THREE SPECIALIZED AGENT EXECUTION PATHS SIMULTANEOUSLY.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="kinetic-card-invert p-8 text-left group cursor-pointer">
            <div className="text-xs font-mono font-bold text-[#DFE104] group-hover:text-black uppercase mb-2">// AGENT 01</div>
            <h4 className="text-2xl font-extrabold text-[#FAFAFA] group-hover:text-black uppercase mb-3">RESEARCH AGENT</h4>
            <p className="text-sm text-[#A1A1AA] group-hover:text-black font-medium leading-relaxed uppercase">
              SYNTHESIZES OVERALL COMPANY DESCRIPTION, BUSINESS MODEL MECHANICS, REVENUE ESTIMATES, AND EXECUTIVE TEAM SIGNALS.
            </p>
          </div>

          <div className="kinetic-card-invert p-8 text-left group cursor-pointer">
            <div className="text-xs font-mono font-bold text-[#DFE104] group-hover:text-black uppercase mb-2">// AGENT 02</div>
            <h4 className="text-2xl font-extrabold text-[#FAFAFA] group-hover:text-black uppercase mb-3">COMPETITOR DISCOVERY</h4>
            <p className="text-sm text-[#A1A1AA] group-hover:text-black font-medium leading-relaxed uppercase">
              DISCOVERS DIRECT MARKET RIVALS, ADJACENT CATEGORY INCUMBENTS, AND FUNCTIONAL SUBSTITUTE PRODUCTS ACROSS WEB DATA.
            </p>
          </div>

          <div className="kinetic-card-invert p-8 text-left group cursor-pointer">
            <div className="text-xs font-mono font-bold text-[#DFE104] group-hover:text-black uppercase mb-2">// AGENT 03</div>
            <h4 className="text-2xl font-extrabold text-[#FAFAFA] group-hover:text-black uppercase mb-3">RISK ANALYSIS AGENT</h4>
            <p className="text-sm text-[#A1A1AA] group-hover:text-black font-medium leading-relaxed uppercase">
              SURFACES POTENTIAL BUSINESS RISKS, REGULATORY LIABILITIES, MARKET HEADWINDS, AND CLAIM ANOMALIES.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: DETERMINISTIC VERIFICATION */}
      <section className="max-w-[95vw] mx-auto px-4 md:px-8">
        <div className="p-8 md:p-12 bg-[#27272A] border-2 border-[#DFE104]">
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#09090B] border-2 border-[#DFE104] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <ShieldCheck className="w-4 h-4 text-[#DFE104]" />
            <span>RAPIDFUZZ FACT CHECKING</span>
          </div>
          <h3 className="text-3xl md:text-5xl font-extrabold text-[#FAFAFA] uppercase tracking-tighter mb-4">
            DETERMINISTIC FACT GROUNDING
          </h3>
          <p className="text-[#FAFAFA] text-base md:text-lg font-medium leading-relaxed uppercase max-w-4xl mb-8">
            VERIFICATION IS NON-GENERATIVE. EXTRACTED FACTS UNDERGO ALGORITHMIC LEVENSHTEIN AND FUZZY RATIO MATCHING AGAINST RAW SCRAPED SOURCE TEXT TO ELIMINATE HALLUCINATIONS.
          </p>

          <div className="p-6 bg-[#09090B] border-2 border-black text-xs font-mono font-bold space-y-3 uppercase text-[#FAFAFA] max-w-3xl">
            <div className="text-[#DFE104] font-extrabold text-sm">// VERIFICATION PROTOCOL:</div>
            <div>1. AI EXTRACT → FACT CANDIDATE</div>
            <div>2. CROSS-SOURCE DOCUMENT LOOKUP</div>
            <div>3. RAPIDFUZZ.TOKEN_SET_RATIO &gt; 85%</div>
            <div className="text-[#DFE104] text-sm pt-2 border-t border-[#3F3F46]">
              RESULT: VERIFIED EVIDENCE (0% HALLUCINATION)
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
