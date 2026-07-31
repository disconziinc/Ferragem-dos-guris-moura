import {
  BadgeCheck,
  Bolt,
  Boxes,
  Coins,
  Droplets,
  HardHat,
  Hammer,
  Headset,
  HeartHandshake,
  Home,
  KeyRound,
  Layers,
  MessageCircle,
  PackageCheck,
  PaintRoller,
  Plug,
  ShieldCheck,
  Sprout,
  Tag,
  Truck,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  BadgeCheck,
  Bolt,
  Boxes,
  Coins,
  Droplets,
  HardHat,
  Hammer,
  Headset,
  HeartHandshake,
  Home,
  KeyRound,
  Layers,
  MessageCircle,
  PackageCheck,
  PaintRoller,
  Plug,
  ShieldCheck,
  Sprout,
  Tag,
  Truck,
};

export function BrandIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Hammer;
  return <Icon className={className} aria-hidden="true" />;
}
