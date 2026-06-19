import {
  Layers,
  Network,
  Code2,
  Sparkles,
  BookOpen,
  Brain,
  Database,
  Palette,
  Rocket,
  Globe,
  type LucideIcon,
} from "lucide-react";

// Maps the icon_name text column from Supabase to an actual Lucide component.
// Falls back to BookOpen for unrecognized values so the UI never breaks.
const ICON_MAP: Record<string, LucideIcon> = {
  Layers,
  Network,
  Code2,
  Sparkles,
  BookOpen,
  Brain,
  Database,
  Palette,
  Rocket,
  Globe,
};

export function resolveIcon(iconName: string): LucideIcon {
  return ICON_MAP[iconName] ?? BookOpen;
}
