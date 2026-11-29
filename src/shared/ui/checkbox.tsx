import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "./cn";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      checked,
      defaultChecked = false,
      onCheckedChange,
      onChange,
      ...props
    },
    ref
  ) => {
    const isControlled = typeof checked === "boolean";
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
    const isChecked = isControlled ? checked : internalChecked;

    return (
      <label className="relative inline-flex items-center cursor-pointer select-none">
        <input
          type="checkbox"
          ref={ref}
          checked={isChecked}
          onChange={(e) => {
            if (!isControlled) {
              setInternalChecked(e.target.checked);
            }
            onChange?.(e);
            onCheckedChange?.(e.target.checked);
          }}
          className="peer sr-only"
          {...props}
        />
        <div
          className={cn(
            "h-4 w-4 shrink-0 rounded border transition-colors flex items-center justify-center text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#F05423]",
            isChecked
              ? "bg-[#F05423] border-[#F05423]"
              : "border-zinc-400 bg-white dark:bg-black dark:border-zinc-700",
            className
          )}
        >
          {isChecked && (
            <Check className="h-3 w-3 stroke-[3] text-white" />
          )}
        </div>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
