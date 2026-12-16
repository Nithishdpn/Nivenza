import {
  Brain,
  Code2,
  Cpu,
  Database,
  FileText,
  Mail,
  Megaphone,
  MousePointerClick,
  Palette,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

export type ServiceIconName =
  | "sparkles"
  | "cpu"
  | "users"
  | "trending"
  | "smartphone"
  | "mouse-pointer"
  | "megaphone"
  | "search"
  | "file-text"
  | "mail"
  | "database"
  | "code"
  | "settings"
  | "palette"
  | "brain";

const ICON_MAP = {
  sparkles: Sparkles,
  cpu: Cpu,
  users: Users,
  trending: TrendingUp,
  smartphone: Smartphone,
  "mouse-pointer": MousePointerClick,
  megaphone: Megaphone,
  search: Search,
  "file-text": FileText,
  mail: Mail,
  database: Database,
  code: Code2,
  settings: Settings,
  palette: Palette,
  brain: Brain,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
