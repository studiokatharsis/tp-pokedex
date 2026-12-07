
type ActionButtonProps = {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'danger';
};

export default function ActionButton({
  label,
  onClick,
  variant = 'primary',
}: ActionButtonProps) {
  const baseClasses =
    'w-full py-2 px-4 rounded-lg font-medium cursor-pointer transition-colors duration-200 text-sm flex items-center justify-center gap-2';
  
  const variantClasses =
    variant === 'danger'
      ? 'bg-red-600 hover:bg-red-700 text-white'
      : 'bg-indigo-600 hover:bg-indigo-500 text-white';

  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses}`}>
      {label}
    </button>
  );
}