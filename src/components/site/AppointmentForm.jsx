import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { buildAppointmentWhatsAppUrl } from "@/lib/contact";
import { departments, site } from "@/data/site";

const initialState = {
  name: "",
  phone: "",
  department: "",
  preferredDate: "",
  preferredTime: "",
  consent: false,
};

export function AppointmentForm({
  buttonLabel = "Book on WhatsApp",
  successTitle = "Appointment request opened!",
  successText = "Your appointment request is ready to send in WhatsApp.",
}) {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const formId = useId();

  const handleChange = (event) => {
    const { checked, name, type, value } = event.target;
    setFormData((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!/^[\d +()-]{7,}$/.test(formData.phone)) {
      setStatus("error");
      setError("Please enter a valid phone number.");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.department ||
      !formData.preferredDate ||
      !formData.consent
    ) {
      setStatus("error");
      setError("Please fill in the required appointment details.");
      return;
    }

    const url = buildAppointmentWhatsAppUrl(site.whatsapp, formData);
    const popup = window.open(url, "_blank");

    if (popup) {
      popup.opener = null;
    } else {
      window.location.href = url;
    }

    setStatus("ok");
    setError("");
    setFormData(initialState);
  };

  if (status === "ok") {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full gradient-brand text-2xl text-white">
          {"\u2713"}
        </div>
        <h3 className="mt-4 text-xl font-bold">{successTitle}</h3>
        <p className="mt-2 text-muted-foreground">{successText}</p>
        <p className="mt-2 text-sm font-medium text-foreground/75">
          Your request is complete only after you press Send in WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 font-semibold text-brand"
        >
          Book another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full Name"
          id={`${formId}-name`}
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <Input
          label="Phone Number"
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-department`} className="text-sm font-medium text-foreground/80">
          Department
        </label>
        <select
          id={`${formId}-department`}
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
          className="mt-1 w-full rounded-lg border border-input bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand"
        >
          <option value="">Select a department</option>
          {departments.map((department) => (
            <option key={department.slug} value={department.name}>
              {department.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Preferred Date"
          id={`${formId}-date`}
          name="preferredDate"
          type="date"
          min={new Date().toISOString().slice(0, 10)}
          value={formData.preferredDate}
          onChange={handleChange}
          required
        />
        <Input
          label="Preferred Time"
          id={`${formId}-time`}
          name="preferredTime"
          type="time"
          value={formData.preferredTime}
          onChange={handleChange}
        />
      </div>

      <label className="flex items-start gap-3 rounded-xl bg-muted p-3 text-sm text-foreground/80">
        <input
          type="checkbox"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--brand)]"
        />
        <span>
          I consent to these details being transferred to WhatsApp for appointment coordination and
          have read the{" "}
          <Link to="/privacy" className="font-semibold text-brand underline">
            privacy notice
          </Link>
          .
        </span>
      </label>
      <p className="text-xs text-muted-foreground">
        Do not use this form for emergencies or include medical records. Call{" "}
        {site.phones.emergency} for urgent help.
      </p>
      {error ? (
        <p role="alert" className="text-sm text-emergency">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="rounded-full gradient-brand py-3 font-semibold text-white shadow-soft transition hover:opacity-95"
      >
        {buttonLabel}
      </button>
    </form>
  );
}

function Input({ id, label, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground/80">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="mt-1 w-full rounded-lg border border-input bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand"
      />
    </div>
  );
}
