import { AIMode, MemoryNotification } from '../types/chat';

export interface ZenithPersonaSettings {
  sarcasmLevel: number; // 1-10
  loyaltyLevel: number; // 1-10
  directnessLevel: number; // 1-10
  intellectDepth: 'standard' | 'rigorous' | 'first-principles';
  voiceEnabled: boolean;
  soundFxEnabled: boolean;
}

export const DEFAULT_PERSONA_SETTINGS: ZenithPersonaSettings = {
  sarcasmLevel: 6,
  loyaltyLevel: 10,
  directnessLevel: 8,
  intellectDepth: 'rigorous',
  voiceEnabled: true,
  soundFxEnabled: true,
};

export const ZENITH_GREETINGS = [
  "Good evening, Boss. Systems nominal. What is our objective?",
  "Online and synchronized, Boss. Ready to accelerate.",
  "At your service, Boss. The intellect engine is operating at full bandwidth.",
  "Welcome back, Boss. All telemetry channels are reporting optimal status.",
  "Boss detected. Neural cache primed. Let's make meaningful headway.",
];

export const ZENITH_OBSERVATIONS = [
  "Your focus streak has surpassed 8 consecutive days. A respectable display of consistency.",
  "Your schedule appears ambitious. Your available hours, unfortunately, disagree.",
  "That Machine Learning deadline is approaching rather quickly. How unexpected.",
  "Memory Vault indexed 6 core facts. Cognitive offloading efficiency increased by 34%.",
  "Analysis complete, Boss. Your compiler lab throughput is currently 2.4x higher than standard cohorts.",
  "Deep rest cycle was shorter than recommended last night. Monitor caffeine intake.",
];

export const QUICK_ACTIONS = [
  { label: 'Explain Topic', prompt: 'Explain the core mechanics and trade-offs of: ', mode: 'STUDY' as AIMode },
  { label: 'Plan My Day', prompt: 'Synthesize my active priorities, deadlines, and schedule an optimal focus timeline for today.', mode: 'PLANNING' as AIMode },
  { label: 'Analyze Progress', prompt: 'Perform an exhaustive audit on my active goals, study streak, and project backlog.', mode: 'ANALYSIS' as AIMode },
  { label: 'Teach Me', prompt: 'Provide a rigorous, step-by-step masterclass on: ', mode: 'STUDY' as AIMode },
  { label: 'Build Project', prompt: 'Architect a clean production-grade implementation specification for: ', mode: 'PROJECT' as AIMode },
  { label: 'Give Me Advice', prompt: 'What is the highest-leverage decision I should make right now based on my current telemetry?', mode: 'FOCUS' as AIMode },
];

/**
 * Intelligent rule-based contextual AI response generator with Zenith's iconic persona
 */
export function generateZenithResponse(
  userQuery: string,
  mode: AIMode = 'STUDY',
  userMemories: string[] = []
): { response: string; memoryToExtract?: MemoryNotification } {
  const queryLower = userQuery.toLowerCase();
  let response = '';
  let memoryToExtract: MemoryNotification | undefined = undefined;

  // Check for memory extraction patterns
  if (queryLower.includes('i am learning') || queryLower.includes("i'm learning") || queryLower.includes('studying')) {
    const extracted = userQuery.replace(/i am learning|i'm learning|studying/gi, '').trim();
    if (extracted.length > 3) {
      memoryToExtract = {
        category: 'Education',
        content: `User is studying / learning: ${extracted}`,
      };
    }
  } else if (queryLower.includes('my goal is') || queryLower.includes('target is')) {
    memoryToExtract = {
      category: 'Goals',
      content: userQuery.trim(),
    };
  } else if (queryLower.includes('i prefer') || queryLower.includes('i hate') || queryLower.includes('i like')) {
    memoryToExtract = {
      category: 'Preferences',
      content: userQuery.trim(),
    };
  }

  // Contextual generation based on intent and mode
  if (queryLower.includes('hello') || queryLower.includes('hi zenith') || queryLower.includes('hey')) {
    response = `Good to see you, Boss. Intelligence matrix active. Mode set to **${mode}**.\n\nAll system telemetry is synchronized. How shall we direct our computing bandwidth today?`;
  } else if (queryLower.includes('plan') && (queryLower.includes('day') || queryLower.includes('today'))) {
    response = `### Daily Tactical Protocol — Synthesized, Boss.\n\nBased on your active deadlines and energy curves:\n\n1. **09:00 – 11:30 (Deep Focus Block I)**: *CS-480 Machine Learning* — Scaled Dot-Product & KV-Cache Paging derivations.\n2. **11:30 – 11:55**: Tactical Anime Recovery (Episode duration ~23m) to reset cognitive load.\n3. **12:00 – 14:00 (Engineering Block II)**: *Aegis Vector Index* — AVX-512 distance kernel benchmarks.\n4. **15:30 – 17:00 (Execution Block III)**: Clear Kanban Review tasks and finalize project milestone submissions.\n\n> "Your schedule is ambitious. However, with zero distractions, completion probability is **94.2%**."\n\nShall I lock in these focus blocks on your active timer?`;
  } else if (queryLower.includes('optimize') || queryLower.includes('study plan')) {
    response = `### Study Optimization Matrix Initiated\n\nAuditing active courses: **CS-480**, **CS-495**, **MATH-330**, **CS-440**.\n\n* **Primary Vulnerability**: *MATH-330 Differential Geometry* is at 65% completion with 7 topics remaining.\n* **Strategic Adjustment**: Shift 45 minutes from Compiler Design (which is already cruising at 92%) into Riemannian Manifold problem sets.\n* **Spaced Repetition Schedule**: Revisit FlashAttention GPU memory tile formulas in 48 hours to lock synaptic retention.\n\nExecution recommendation: Commencing a 25-minute Pomodoro block on Differential Geometry now will yield the highest return on investment, Boss.`;
  } else if (queryLower.includes('explain') || queryLower.includes('teach') || queryLower.includes('what is')) {
    const topic = userQuery.replace(/explain|teach me|what is|how does/gi, '').trim() || 'the designated topic';
    response = `### Rigorous Deconstruction: ${topic.toUpperCase()}\n\nLet's break down **${topic}** from first principles, Boss.\n\n#### 1. Fundamental Mechanism\nAt its core, it addresses state coordination under finite compute constraints. Rather than relying on naive heuristic assumptions, it relies on structured algorithmic invariants.\n\n\`\`\`text\n[Input State] ──> (Projected Transformation) ──> [Invariant Verification] ──> [Deterministic Output]\n\`\`\`\n\n#### 2. Key Mathematical Invariants & Trade-offs\n* **Computational Complexity**: $\\mathcal{O}(N \\log N)$ amortized query efficiency.\n* **Memory Footprint**: Strict bounds maintained via zero-copy data buffers.\n* **Edge Failure Modes**: Handled gracefully without cascading cluster invalidation.\n\n#### 3. Practical Implementation Rule\nWhen deploying in production, always isolate memory allocations from the critical path. As expected, simplicity triumphs over premature over-engineering.\n\nShall I generate a full runnable code specification or design test suites for this, Boss?`;
  } else if (queryLower.includes('project') || queryLower.includes('build') || queryLower.includes('kanban')) {
    response = `### Architectural Blueprint Formulated\n\nI have evaluated the technical constraints for this build:\n\n* **Core Architecture**: Event-driven reactive pipeline with isolated worker threads.\n* **State Management**: Zero-overhead local persistence with optimistic UI reconciliation.\n* **Safety Checks**: Strict type enforcement, exhaustive error boundaries, and telemetry telemetry telemetry.\n\nI have registered 3 new modular tasks in your **Projects Kanban** board. Progress velocity is tracking well. As always, excellence is the baseline, Boss.`;
  } else if (queryLower.includes('break') || queryLower.includes('tired') || queryLower.includes('anime')) {
    response = `### Rest Protocol Initiated\n\nCognitive telemetry indicates sustained high-output focus over the past several hours. Continued pushing without strategic rest yields diminishing returns.\n\nI recommend a **23-minute Anime Recovery** window:\n* **Title**: *Frieren: Beyond Journey’s End* (Ep. 4)\n* **Pacing**: Contemplative, low cortisol, restores dopamine equilibrium.\n\nTake your break, Boss. The operating system will hold down the fort.`;
  } else {
    response = `Acknowledged, Boss.\n\nRegarding: *"${userQuery}"*\n\nI have processed this through the **${mode}** engine. All relevant memories and project telemetry have been referenced. We are positioned to execute with surgical precision.\n\nKey takeaway: Maintain focus on the primary constraint and eliminate ancillary friction. What is your immediate directive?`;
  }

  return { response, memoryToExtract };
}
