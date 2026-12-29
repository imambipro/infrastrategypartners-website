import {
  ClipboardCheck, ChartNoAxesCombined, Handshake, DraftingCompass, Lightbulb, Landmark, GraduationCap, Target,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/site";

const map = {
  feasibility: ClipboardCheck,
  financial: ChartNoAxesCombined,
  ppp: Handshake,
  engineering: DraftingCompass,
  unsolicited: Lightbulb,
  financing: Landmark,
  capacity: GraduationCap,
  evaluation: Target,
} satisfies Record<IconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C strokeWidth={1.4} aria-hidden {...props} />;
}
