import { typeColor } from '../models/pokemon';

export default function TypeBadge({ type }: { type: string }) {
  return (
    <span
      className={`${typeColor(type)} inline-block text-xs font-bold px-2.5 py-0.5 rounded-full`}
    >
      {type}
    </span>
  );
}
