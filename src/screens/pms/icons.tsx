import {
  Activity,
  MoreVertical,
  Clock,
  Plane,
  Gift,
  DollarSign,
  Calculator,
  ShieldCheck,
  Upload,
  Info,
  ChevronLeft,
  CalendarRange,
  CalendarSync,
  CalendarX,
  MessageCircle,
  List,
  LayoutGrid,
  Pipette,
  X,
  Pause,
  History,
  Trash2,
  Pencil,
  ArrowUp,
  Mic,
  Home,
  CalendarCog,
  BookOpen,
  Bot,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CalendarDays,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  Eye,
  Grid3x3,
  Hotel,
  Globe,
  Landmark,
  Lock,
  LogIn,
  Mail,
  Martini,
  Monitor,
  Megaphone,
  MessageSquare,
  Plus,
  Receipt,
  RefreshCcw,
  Search,
  Settings,
  Shuffle,
  Sparkles,
  Star,
  Store,
  Tags,
  TrendingUp,
  User,
  UserRoundPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Los íconos que usa la pantalla del PMS, resueltos desde `lucide-react`.
 *
 * El export de Claude Design los pinta con `<i data-lucide="…">` y un script
 * que trae `unpkg.com/lucide@latest` — **no sirve acá** (CLAUDE.md §9): no hay
 * red durante el render y `@latest` no es reproducible. El paquete queda
 * pineado en `package.json`.
 *
 * Las claves son las mismas del `data-lucide` original, en camelCase, para
 * que el mapeo contra el `.dc` sea uno a uno.
 */
export const icons = {
  activity: Activity,
  moreVertical: MoreVertical,
  clock: Clock,
  plane: Plane,
  gift: Gift,
  dollarSign: DollarSign,
  calculator: Calculator,
  shieldCheck: ShieldCheck,
  upload: Upload,
  info: Info,
  chevronLeft: ChevronLeft,
  calendarRange: CalendarRange,
  calendarSync: CalendarSync,
  calendarX: CalendarX,
  messageCircle: MessageCircle,
  list: List,
  layoutGrid: LayoutGrid,
  pipette: Pipette,
  x: X,
  pause: Pause,
  history: History,
  trash2: Trash2,
  pencil: Pencil,
  arrowUp: ArrowUp,
  mic: Mic,
  home: Home,
  calendarCog: CalendarCog,
  bookOpen: BookOpen,
  bot: Bot,
  arrowDownRight: ArrowDownRight,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  barChart3: BarChart3,
  bell: Bell,
  building2: Building2,
  calendar: Calendar,
  calendarDays: CalendarDays,
  calendarPlus: CalendarPlus,
  check: Check,
  checkCircle2: CheckCircle2,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  cloud: Cloud,
  eye: Eye,
  grid3x3: Grid3x3,
  hotel: Hotel,
  globe: Globe,
  landmark: Landmark,
  lock: Lock,
  logIn: LogIn,
  mail: Mail,
  martini: Martini,
  monitor: Monitor,
  megaphone: Megaphone,
  messageSquare: MessageSquare,
  plus: Plus,
  receipt: Receipt,
  refreshCcw: RefreshCcw,
  search: Search,
  settings: Settings,
  shuffle: Shuffle,
  sparkles: Sparkles,
  star: Star,
  store: Store,
  tags: Tags,
  trendingUp: TrendingUp,
  user: User,
  userRoundPlus: UserRoundPlus,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

/**
 * Ícono por nombre. Stroke 1.5 y tamaño explícito — el DS especifica 24×24
 * con stroke 1.5, line-style; cada uso pasa su propio tamaño porque la
 * pantalla los usa desde 11px hasta 28px.
 */
export const Icon: React.FC<{
  readonly name: IconName;
  readonly size: number;
  readonly color?: string;
  readonly style?: React.CSSProperties;
}> = ({ name, size, color, style }) => {
  const Cmp = icons[name];
  return (
    <Cmp
      size={size}
      color={color}
      strokeWidth={1.5}
      style={{ flex: "none", ...style }}
    />
  );
};
