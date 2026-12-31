import { cn } from "@/lib/utils";

/** An icon button in the projector's bar: the question projector and the class deck share it. */
export default function ControlButton({
  onClick,
  label,
  children,
  disabled,
  hidden,
  large,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  disabled?: boolean;
  hidden?: boolean;
  /** The phone's bottom bar: a thumb-sized target with a border. */
  large?: boolean;
}) {
  if (hidden) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40",
        large ? "h-11 w-11 border" : "h-9 w-9"
      )}
    >
      {children}
    </button>
  );
}
