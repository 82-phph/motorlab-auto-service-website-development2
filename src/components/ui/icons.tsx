import {
  Cog,
  CircleDot,
  ClipboardCheck,
  Disc3,
  Droplets,
  Gauge,
  ScanLine,
  SearchCheck,
  Snowflake,
  Timer,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const map: Record<ServiceIconName, LucideIcon> = {
  scan: ScanLine,
  droplets: Droplets,
  disc: Disc3,
  wrench: Wrench,
  "circle-dot": CircleDot,
  gauge: Gauge,
  cog: Cog,
  timer: Timer,
  snowflake: Snowflake,
  zap: Zap,
  "clipboard-check": ClipboardCheck,
  "search-check": SearchCheck,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden="true" />;
}
