import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetTitle = DialogPrimitive.Title;
export const SheetDescription = DialogPrimitive.Description;

type SheetSide = "bottom" | "right";

interface SheetContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: SheetSide;
  closeLabel?: string;
}

const sideClasses: Record<SheetSide, string> = {
  bottom: "inset-x-0 bottom-0 max-h-[88dvh] rounded-t-3xl border-t data-[state=closed]:translate-y-full data-[state=open]:translate-y-0",
  right: "inset-y-0 end-0 h-full w-[min(90vw,420px)] border-s data-[state=closed]:translate-x-full data-[state=open]:translate-x-0",
};

export function SheetContent({
  side = "right",
  className = "",
  children,
  closeLabel = "Close",
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 data-[state=open]:opacity-100" />
      <DialogPrimitive.Content
        {...props}
        className={`fixed z-50 flex flex-col border-[#dfe7dd] bg-white text-[#183427] shadow-2xl outline-none transition-transform duration-300 ${sideClasses[side]} ${className}`}
      >
        {children}
        <DialogPrimitive.Close
          aria-label={closeLabel}
          className="absolute end-4 top-4 grid size-9 place-items-center rounded-lg text-[#52635a] transition hover:bg-[#f4f7f2] hover:text-[#103e30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]"
        >
          <X size={18} aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
