// The knowledge base's shapes. Spec: docs/superpowers/specs/2026-12-12-knowledge-base-design.md

export const STATUSES = ["draft", "approved"] as const;
export const SKILLS = ["recall", "calculate", "interpret", "judge"] as const;
export const CONTENT_TYPES = ["concept", "example", "drill", "case"] as const;
export const FORMATS = ["mcq", "multi", "numeric", "ordering"] as const;

export type Status = (typeof STATUSES)[number];
export type Skill = (typeof SKILLS)[number];
export type ContentType = (typeof CONTENT_TYPES)[number];
export type Format = (typeof FORMATS)[number];

/** A fixed curriculum node from kms/taxonomy.txt: level (L1), area (L1.FSA) or module (L1.FSA.11). */
export interface TaxonomyNode {
  id: string;
  title: string;
  kind: "level" | "area" | "module";
  parent: string | null;
}

/** One concept: the unit a path stage, a constellation star and a question all point at. */
export interface Topic {
  id: string;
  title: string;
  /** The taxonomy module it sits under, e.g. L1.FSA.11. */
  module: string;
  /** 1 (foundation) to 5 (mastery). Drives path stages later. */
  stage: number;
  prereqs: string[];
  /** Optional constellation star id from content/map. */
  star?: string;
  aliases: string[];
  summary: string;
  status: Status;
  body: string;
}

export interface Content {
  id: string;
  title: string;
  type: ContentType;
  topics: string[];
  skills: Skill[];
  source: string;
  status: Status;
  body: string;
}

export interface Option {
  key: string;
  text: string;
  why?: string;
}

export interface Question {
  id: string;
  topic: string;
  format: Format;
  difficulty: number;
  skills: Skill[];
  /** mcq: "B". multi (select all that apply): ["A", "C"]. numeric: 2.5. ordering: ["C", "A", "B"]. */
  answer: string | number | string[];
  /** numeric only: allowed absolute error. Default: 0.5% of the answer. */
  tolerance?: number;
  unit?: string;
  /** Optional ticker for company-based games. */
  company?: string;
  source: string;
  status: Status;
  stem: string;
  options: Option[];
  /** Optional nudge shown before the answer. */
  hint?: string;
  explanation: string;
}

export interface KmsIndex {
  version: 1;
  taxonomy: TaxonomyNode[];
  topics: Topic[];
  content: Content[];
  questions: Question[];
  stats: {
    topics: number;
    content: number;
    questions: number;
    approvedQuestions: number;
    topicsWithoutQuestions: string[];
    questionsByArea: Record<string, number>;
  };
}
