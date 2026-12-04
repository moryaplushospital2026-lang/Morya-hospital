import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { AppointmentForm } from "./AppointmentForm";

export function AppointmentModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[oklch(0.15_0.03_250/.68)] p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-dialog-title"
        aria-describedby="appointment-dialog-description"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-soft md:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment form"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground transition hover:bg-brand-soft hover:text-brand"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <h2
            id="appointment-dialog-title"
            className="font-display text-3xl font-bold text-foreground"
          >
            Book Appointment
          </h2>
          <p id="appointment-dialog-description" className="mt-2 text-sm text-muted-foreground">
            Share the essential details and we will open WhatsApp with your appointment request.
          </p>
        </div>

        <div className="mt-6">
          <AppointmentForm
            buttonLabel="Send Appointment Request"
            successText="Your appointment request is ready in WhatsApp."
          />
        </div>
      </div>
    </div>
  );
}
