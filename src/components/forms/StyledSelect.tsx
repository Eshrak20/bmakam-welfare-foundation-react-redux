
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export interface StyledSelectOption {
  value: string;
  label: string;
}

interface StyledSelectProps {
  value: string;
  options: StyledSelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
  disabled?: boolean;
}

export default function StyledSelect({
  value,
  options,
  onChange,
  ariaLabel,
  className = "",
  disabled = false,
}: StyledSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selected =
    options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative w-full ${className}`}
    >
      {/* Dropdown trigger */}
      <button
        type="button"
        className={`flex h-12 w-full items-center justify-between gap-3 rounded-xl border bg-card px-4 text-left text-sm font-semibold text-card-foreground outline-none transition-all duration-200
          ${
            open
              ? "border-ring bg-card ring-2 ring-ring/10"
              : "border-input hover:border-primary/50"
          }
          ${
            disabled
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer"
          }`}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        disabled={disabled || options.length === 0}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="truncate">
          {selected?.label ?? "—"}
        </span>

        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`shrink-0 text-[#52715e] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown options */}
      {open && options.length > 0 && (
        <div
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 top-[calc(100%+8px)] z-50 max-h-[min(360px,calc(100dvh-150px))] w-full overflow-y-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg animate-in fade-in slide-in-from-top-1 duration-150"
        >
          {options.map((option) => {
            const isSelected = option.value === selected?.value;

            return (
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors duration-150
                  ${
                    isSelected
                      ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                  }`}
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                <span className="truncate">{option.label}</span>

                {isSelected && (
                  <Check
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-primary"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
