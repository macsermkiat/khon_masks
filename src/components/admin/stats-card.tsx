import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
}

export function StatsCard({ title, value, icon: Icon, description }: StatsCardProps) {
  return (
    <div className="p-6 bg-khon-dark-surface rounded border border-khon-gold/10">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-medium uppercase tracking-wider text-khon-ivory/40">
          {title}
        </p>
        <Icon className="w-5 h-5 text-khon-gold/40" />
      </div>
      <p className="text-2xl font-bold text-khon-ivory">{value}</p>
      {description && (
        <p className="text-xs text-khon-ivory/30 mt-1">{description}</p>
      )}
    </div>
  );
}
