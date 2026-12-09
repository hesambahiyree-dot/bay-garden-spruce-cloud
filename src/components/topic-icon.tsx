import {
  ChartColumn,
  Divide,
  Equal,
  Hash,
  Plus,
  Puzzle,
  Radical,
  Sigma,
  Triangle,
  Variable,
  type LucideIcon,
} from "lucide-react";
import type { TopicId } from "@/data/types";

const ICONS: Record<TopicId, LucideIcon> = {
  arithmetic: Plus,
  integers: Hash,
  fractions: Divide,
  powers: Radical,
  algebra: Variable,
  equations: Equal,
  inequalities: Sigma,
  geometry: Triangle,
  stats: ChartColumn,
  puzzles: Puzzle,
};

export function TopicIcon({ id, className }: { id: TopicId; className?: string }) {
  const Icon = ICONS[id];
  return <Icon className={className} />;
}
