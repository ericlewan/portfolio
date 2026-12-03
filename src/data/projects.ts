// Short-format project pages ("story + stage").
// Kept outside the Keystatic-managed case-study frontmatter so editing a case
// study in Keystatic can't strip these fields. Keyed by case-study file slug.

export type Frame =
  | { type?: 'image'; label: string; src: string; alt: string; caption?: string }
  | { type: 'video'; label: string; videoId: string; thumbnail: string; caption?: string };

export interface Metric {
  value: string;
  label: string;
}

export interface ShortProject {
  company: string;
  year: string;
  role: string;
  /** Plain title; the part after "|" is set in italic serif. */
  title: string;
  /** Paragraphs. Keep the whole story under ~120 words. */
  story: string[];
  metrics: Metric[];
  /** "steps" = segmented stepper with autoplay; "compare" = before/after slider (first two frames). */
  mode: 'steps' | 'compare';
  frames: Frame[];
  /** Light-mode stage tint. */
  tint: string;
  /** Optional long-form layer, collapsed by default. */
  deeper?: { heading: string; body: string[] }[];
}

const AI = '/Images/AI Agent at Quidget';

export const projects: Record<string, ShortProject> = {
  'quidget-ai-agent': {
    company: 'Quidget',
    year: '2024',
    role: 'Founding Designer',
    title: 'AI Agent onboarding|in under two minutes',
    story: [
      'Business owners had to upload PDFs, configure flows and brand a widget before they could find out if the AI understood their business. Most gave up first.',
      'So I flipped it. Enter your website and watch the agent build itself: it scans your content, pulls your logo and colours, and reads your tone. I also wrote the prompts behind the extraction, so nobody has to make a manual decision along the way.',
      'The setup became the demo. The demo became the sale.',
    ],
    metrics: [
      { value: '< 2 min', label: 'Setup time, down from hours' },
      { value: '0', label: 'Manual decisions during setup' },
    ],
    mode: 'steps',
    tint: '#EEF2FF',
    frames: [
      {
        label: 'Train',
        src: `${AI}/0401a0b9-b468-467f-a38b-59e8a962a998.webp`,
        alt: 'Step 2 — Train your AI Agent',
        caption: 'The agent scans your website and documents and prepares every source on its own.',
      },
      {
        label: 'Customize',
        src: `${AI}/b908c25d-19e5-4164-a98c-e2beb0c42983.webp`,
        alt: 'Step 3 — Customize your AI Agent',
        caption: 'Logo, brand colour, welcome message and suggested questions are already filled in.',
      },
      {
        label: 'Ready',
        src: `${AI}/212c171b-0d75-4e59-98da-3451135a0554.webp`,
        alt: 'Your AI Agent is ready',
        caption: 'A branded agent answering real questions about your business.',
      },
      {
        type: 'video',
        label: 'Walkthrough',
        videoId: 'IGQTsiDC-7Y',
        thumbnail: `${AI}/ai-agent-video-thumbnail.webp`,
        caption: 'Josh, VP of Product, walking through the full flow.',
      },
    ],
    deeper: [
      {
        heading: 'Why it was a psychological problem',
        body: [
          'People wanted to know if the AI could understand their business, but had to invest hours of work just to find out. Setup abandonment was the single biggest barrier between signup and activation. The product worked. Users just never got far enough to discover it.',
        ],
      },
      {
        heading: 'What made it hard',
        body: [
          'Complex server-side processing had to feel like something other than waiting. Brand extraction had to feel natural, not like watching a progress bar.',
          'Every component had to work across any colour scheme, logo style or industry. A law firm and a coffee shop both had to end up with something that felt intentional.',
        ],
      },
    ],
  },
};
