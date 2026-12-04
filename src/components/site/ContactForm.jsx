import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { buildWhatsAppUrl } from "@/lib/contact";
import { departments, site } from "@/data/site";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";

const initialState = {
  name: "",
  phone: "",
  email: "",
  department: "",
  message: "",
  consent: false,
};

export function ContactForm({ submitLabel = "Submit Form", whatsappLabel = "Send on WhatsApp" }) {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const [successMessage, setSuccessMessage] = useState({
    title: "Message sent!",
    text: "Thank you for contacting us. Our hospital team will get back to you soon.",
  });
  const [error, setError] = useState("");
  const formId = useId();

  const handleChange = (event) => {
    const { checked, name, type, value } = event.target;
    setFormData((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const validateForm = () => {
    if (!/^[\d +()-]{7,}$/.test(formData.phone)) {
      setStatus("error");
      setError("Please enter a valid phone number.");
      return false;
    }

    if (
      !formData.name.trim() ||
      !formData.department ||
      !formData.message.trim() ||
      !formData.consent
    ) {
      setStatus("error");
      setError("Please fill in the required fields.");
      return false;
    }

    return true;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) {
      return;
    }

    const url = buildWhatsAppUrl(site.whatsapp, formData);
    const popup = window.open(url, "_blank");

    if (popup) {
      popup.opener = null;
    } else {
      window.location.href = url;
    }

    setSuccessMessage({
      title: "WhatsApp opened!",
      text: "Your message is ready to send to our hospital team.",
    });
    setStatus("ok");
    setError("");
    setFormData(initialState);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setError("Email enquiries are temporarily unavailable. Please use WhatsApp or call us.");
      return;
    }

    if (!validateForm()) {
      return;
    }

    setStatus("loading");
    setError("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(event.currentTarget),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "The message could not be sent.");
      }

      setSuccessMessage({
        title: "Message sent!",
        text: "Thank you for contacting us. Our hospital team will get back to you soon.",
      });
      setStatus("ok");
      setFormData(initialState);
    } catch (submitError) {
      setStatus("error");
      setError(submitError.message || "The message could not be sent. Please call the hospital.");
    }
  };

  if (status === "ok") {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full gradient-brand text-2xl text-white">
          {"\u2713"}
        </div>
        <h3 className="mt-4 text-xl font-bold">{successMessage.title}</h3>
        <p className="mt-2 text-muted-foreground">{successMessage.text}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 font-semibold text-brand"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
      className="grid gap-4"
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value={`New contact enquiry from ${site.shortName}`} />
      <input type="hidden" name="from_name" value={site.shortName} />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />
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
      <Input
        label="Email"
        id={`${formId}-email`}
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />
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
      <div>
        <label htmlFor={`${formId}-message`} className="text-sm font-medium text-foreground/80">
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Briefly describe your concern..."
          className="mt-1 w-full rounded-lg border border-input bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand"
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
          I consent to these details being processed by Web3Forms or WhatsApp, depending on the
          option I choose, and have read the{" "}
          <Link to="/privacy" className="font-semibold text-brand underline">
            privacy notice
          </Link>
          .
        </span>
      </label>
      <p className="text-xs text-muted-foreground">
        Do not include medical records or use this form for emergencies. Call{" "}
        {site.phones.emergency} for urgent care.
      </p>
      {error ? (
        <p role="alert" className="text-sm text-emergency">
          {error}
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="submit"
          value="email"
          disabled={status === "loading" || !WEB3FORMS_ACCESS_KEY}
          className="rounded-full gradient-brand py-3 font-semibold text-white shadow-soft transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading"
            ? "Submitting..."
            : WEB3FORMS_ACCESS_KEY
              ? submitLabel
              : "Email form unavailable"}
        </button>
        <button
          type="button"
          onClick={handleWhatsApp}
          disabled={status === "loading"}
          className="rounded-full border border-brand px-4 py-3 font-semibold text-brand transition hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          {whatsappLabel}
        </button>
      </div>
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
