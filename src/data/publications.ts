export interface Publication {
  venue: string;
  title: string;
  authors: string;
  url?: string;
  /** Artifact / code repository, when there is one. */
  code?: string;
  /** e.g. a best-paper nomination. Rendered as an accent chip. */
  award?: string;
}

// Links restored from the previous site — the mockup dropped all three.
// Normalised to arXiv /abs/ landing pages rather than direct /pdf/.
export const publications: Publication[] = [
  {
    venue: 'Submitted to ISCA 2027',
    title: 'Understudy: Putting GPU Fault Stalls to Work',
    authors: '<span class="you">Samarth Narang</span>, Aamer Jaleel, Brandon Reagen',
    url: '/papers/narang-understudy-2026.pdf',
  },
  {
    venue: 'Submitted to ISCA 2027',
    title: 'Compressing Page-Table Leaves in Shared Caches',
    authors: '<span class="you">Samarth Narang</span>, Aamer Jaleel, Brandon Reagen',
    url: 'https://arxiv.org/abs/2611.24992',
  },
  {
    venue: 'Submitted to MLSys 2027',
    title: 'Checking Tensor Index Transformations with Independent Contracts',
    authors: '<span class="you">Samarth Narang</span>, Brandon Reagen',
    url: 'https://arxiv.org/abs/2612.08140',
  },
  {
    venue: 'Submitted to S&P 2027',
    title: 'Quietus: Detecting False Finality in DMA Buffer Reclamation',
    authors: '<span class="you">Samarth Narang</span>, Brandon Reagen',
    url: 'https://arxiv.org/abs/2612.04862',
  },
  {
    venue: 'A³ Workshop @ MICRO 2026',
    title: 'Right Fix, Wrong Reason: Repair and Diagnosis in a CHIA RTL Debugging Loop',
    authors: '<span class="you">Samarth Narang</span>, Brandon Reagen',
    url: 'https://openreview.net/forum?id=ttSSGYDb82',
    code: 'https://github.com/snarang181/yarrow',
  },
  {
    venue: 'HASP 2026',
    title: 'zkDuel: Characterizing SumCheck Prover Kernels across GPU Programming Models',
    authors: '<span class="you">Samarth Narang</span>, Alhad Daftardar, Brandon Reagen',
    url: 'https://dl.acm.org/doi/full/10.1145/3857307.3857312',
    code: 'https://github.com/snarang181/zk-duel',
    award: 'Best Paper Nominee',
  },
  {
    venue: 'MLBench @ ASPLOS 2026',
    title: 'Analyzing Latency Hiding and Parallelism in an MLIR-based AI Kernel Compiler',
    authors: 'Javed Absar, <span class="you">Samarth Narang</span>, Muthu Baskaran',
    url: 'https://arxiv.org/abs/2602.20204',
  },
  {
    venue: 'arXiv preprint · 2026',
    title: "Hexagon-MLIR: Qualcomm's NPU AI MLIR Compiler",
    authors: 'Qualcomm AI Compiler Team',
    url: 'https://arxiv.org/abs/2602.19762',
  },
  {
    venue: 'C4ML @ CGO 2025',
    title: 'Tensor Evolution: A Framework for Fast Evaluation of Tensor Computations using Recurrences',
    authors: 'Javed Absar, <span class="you">Samarth Narang</span>, Muthu Baskaran',
    url: 'https://arxiv.org/abs/2502.03402',
  },
];
