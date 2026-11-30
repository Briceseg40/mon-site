export function PlaceholderBadge({ className = "", label = "Emplacement de démonstration" }: { className?: string; label?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-sm bg-accent px-2 py-0.5 text-[12px] font-medium text-fg ${className}`}>
      {label}
    </span>
  );
}
