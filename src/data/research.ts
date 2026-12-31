export interface PaperLink {
  label: string;
  href: string;
}

export interface Paper {
  title: string;
  href: string;
  authors: string;
  venue: string;
  /** One-sentence result, taken from the abstract. May contain HTML. */
  finding: string;
  /** May contain HTML. */
  abstract: string;
  figure: { src: string; alt: string; width: number; height: number };
  links: PaperLink[];
}

export interface Question {
  id: string;
  question: string;
  summary: string;
  papers: Paper[];
}

export const ME = 'Hershraj Niranjani';

export const questions: Question[] = [
  {
    id: 'multi-agent',
    question: 'How should groups of AI agents get their rules?',
    summary:
      'Most multi-agent systems rely on norms written by hand. I look at how LLM agents can discover their own, and what happens when incentives pull against cooperation.',
    papers: [
      {
        title: 'Evolving Interpretable Constitutions for Multi-Agent Coordination',
        href: 'https://arxiv.org/abs/2602.00755',
        authors: 'Ujwal Kumar, Alice Saito, Hershraj Niranjani, Rayan Yessou, Phan Xuan Tan',
        venue: 'ICML 2026',
        finding:
          'Evolved constitutions reach 123% higher societal stability than human-designed baselines, and discover that minimizing communication outperforms verbose coordination.',
        abstract:
          'We present Constitutional Evolution, a framework for automatically discovering behavioral norms in multi-agent LLM systems. Using LLM-driven genetic programming, we evolve constitutions maximizing social welfare. The evolved constitution achieves 123% higher societal stability than human-designed baselines and discovers that minimizing communication outperforms verbose coordination.',
        figure: {
          src: '/papers/const-ai-opt-1500.webp',
          alt: 'Constitutional Evolution framework diagram showing iterative optimization loop',
          width: 1500,
          height: 786,
        },
        links: [
          { label: 'arXiv', href: 'https://arxiv.org/abs/2602.00755' },
          { label: 'OpenReview', href: 'https://openreview.net/forum?id=2rukwU6tI3' },
          { label: 'Poster', href: 'https://icml.cc/virtual/2026/poster/66529' },
        ],
      },
      {
        title: 'Internal vs. External: Comparing Deliberation and Evolution for Multi-Agent Constitutional Design',
        href: 'https://arxiv.org/abs/2605.09128',
        authors: 'Hershraj Niranjani, Ujwal Kumar, Phan Xuan Tan',
        venue: 'ICML 2026, AIWILD Workshop',
        finding:
          'Evolution beats deliberation in collective-action settings, but the advantage inverts once incentives shift. Deliberating agents never propose punishment.',
        abstract:
          'Should the behavioral norms governing multi-agent AI systems emerge from within, through agent self-governance, or be discovered from outside, through optimization? We run the first controlled comparison of internal deliberation and external evolution across three social environments and 180 simulation runs. Evolution significantly outperforms deliberation in collective-action settings, yet its advantage inverts once incentives shift, at times forcing value-destroying cooperation. Tellingly, deliberation never proposes punishment, the cooperation-sustaining mechanism evolution reliably finds, suggesting external optimization wins on peaks while internal self-governance trades peaks for structural responsiveness.',
        figure: {
          src: '/papers/internal-vs-external.svg',
          alt: 'Line chart of stability score as the payoff from cooperating falls from 1.5× to 0.75×. Evolution stays flat near 0.47, while deliberation rises from 0.38 to 0.54 and overtakes it.',
          width: 240,
          height: 180,
        },
        links: [
          { label: 'arXiv', href: 'https://arxiv.org/abs/2605.09128' },
          { label: 'OpenReview', href: 'https://openreview.net/forum?id=O6saoHa63r' },
        ],
      },
      {
        title:
          'Constitutional Arms Races in the Public Goods Game: Co-Evolving LLM Constitutions Under Cooperation-Defection Pressure',
        href: 'https://arxiv.org/abs/2605.26448',
        authors:
          'Ujwal Kumar, Armaan Singh, Arth Singh, Hershraj Niranjani, Machiko Hirota, Takehiro Takayanagi, Alice Saito, Eiji Kamioka, Phan Xuan Tan',
        venue: 'arXiv preprint',
        finding:
          'Over 30 generations, cooperators and free-riders converge to near parity. The evolved free-rider constitutions are readable red-team tests for future designs.',
        abstract:
          'We study adversarial co-evolution of natural-language LLM constitutions, pitting Blue cooperators against Red free-riders over 30 generations in a Public Goods Game and a spatial grid-world. Both factions converge to a near-parity equilibrium (S ≈ 0.78), and adversarial pressure only emerges under a coupled score-advantage fitness target with an adequate evaluation budget. The evolved Red constitutions serve as interpretable red-team artifacts for stress-testing future cooperative designs.',
        figure: {
          src: '/papers/constitutional-arms-race.svg',
          alt: 'Line chart of stability score over 30 generations. Cooperators climb from 0.37 to 0.78. Free-riders start at 0.18, catch up around generation 18, and level off at the same score.',
          width: 240,
          height: 180,
        },
        links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2605.26448' }],
      },
    ],
  },
  {
    id: 'embodiment',
    question: 'Can a frozen robot policy work on a new body?',
    summary:
      'Robot foundation models are trained on a fixed set of embodiments. I look at steering them to new ones without collecting demonstrations or retraining.',
    papers: [
      {
        title: 'Embodiment-Classifier Guidance: Transferring Frozen VLAs Across Robot Dynamics without Demonstrations',
        href: 'https://arxiv.org/abs/2610.22576',
        authors: 'Devin Han, Hershraj Niranjani',
        venue: 'CoRL 2026, SimBench2Real Workshop',
        finding:
          'Nudging each denoising step with a small classifier raises π<sub>0</sub>’s average success on the target bodies from 72% to 80%, with no parameter updates.',
        abstract:
          'Flow-based policies such as π<sub>0</sub> are trained on a fixed set of embodiments, and transferring them to new ones is an open problem. We adapt a frozen π<sub>0</sub> to a new embodiment without demonstrations or parameter updates by nudging each denoising step with the gradient of a lightweight embodiment classifier, trained to distinguish successful action chunks on the source body from those on the target body. On LIBERO with four modified controllers, guidance raises π<sub>0</sub>’s average success on the target bodies from 72% to 80% across 12 suite-controller pairs, a 31% relative reduction in failures.',
        figure: {
          src: '/papers/embodiment-classifier-guidance.webp',
          alt: 'Embodiment-classifier guidance steers a frozen π0, trained on a Panda arm, toward plans that succeed on a KUKA arm with 25% wrist strength by nudging every denoising step; with guidance the robot completes the pick-and-place task, without it the task fails.',
          width: 864,
          height: 408,
        },
        links: [
          { label: 'arXiv', href: 'https://arxiv.org/abs/2610.22576' },
          { label: 'OpenReview', href: 'https://openreview.net/forum?id=aLuF2Kdb7L' },
        ],
      },
    ],
  },
];
