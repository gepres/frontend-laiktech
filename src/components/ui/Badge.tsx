// Etiqueta de color para categorías
interface BadgeProps {
  label: string;
  color?: string;
}

export function Badge({ label, color }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium text-white"
      style={{ backgroundColor: color ?? '#6b7280' }}
    >
      {label}
    </span>
  );
}
