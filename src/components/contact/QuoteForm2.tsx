"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { multipleService, services } from "@/data/services";
import { cn } from "@/lib/cn";
import { submitQuote } from "@/lib/submitQuote";
import { isValidEmail, isValidPhone } from "@/lib/validators";
import {
  ArrowRight,
  Building,
  Check,
  Commercial,
  Mail,
  Marine,
  Phone,
  Pin,
  Tower,
  User,
  Villa,
  WhatsApp,
} from "@/components/ui/Icons";

const stepLabels = ["Service", "Your details", "Finish"];

const properties = [
  { value: "Villa", label: "Villa", icon: <Villa /> },
  { value: "Residential tower", label: "Tower", icon: <Tower /> },
  { value: "Commercial", label: "Commercial", icon: <Commercial /> },
  { value: "Industrial / Marine", label: "Industrial / Marine", icon: <Marine /> },
];

const contactMethods = [
  { value: "Call", icon: <Phone /> },
  { value: "WhatsApp", icon: <WhatsApp /> },
  { value: "Email", icon: <Mail /> },
];

const serviceOptions = [
  ...services.map((s) => ({ value: s.name, label: s.pickLabel, image: s.image })),
  { value: multipleService.name, label: multipleService.pickLabel, image: multipleService.image },
];

const initialFields = {
  property: "",
  name: "",
  company: "",
  phone: "",
  email: "",
  area: "",
  via: "Call",
  msg: "",
};

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
  id: string;
  label: string;
  icon: ReactNode;
  value: string;
  onValue: (v: string) => void;
  prefix?: string;
  bad?: boolean;
  wide?: boolean;
};

function Field({ id, label, icon, value, onValue, prefix, bad, wide, ...input }: FieldProps) {
  return (
    <div
      className={cn(
        "c2-field",
        prefix && "c2-field--pre",
        bad && "c2-field--bad",
        wide && "c2-field--wide",
      )}
    >
      {icon}
      {prefix && (
        <span className="c2-pre" aria-hidden="true">
          {prefix}
        </span>
      )}
      <input id={id} value={value} onChange={(e) => onValue(e.target.value)} placeholder=" " {...input} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default function QuoteForm2() {
  const { service, setService } = useQuote();
  const [step, setStep] = useState(1);
  const [f, setF] = useState(initialFields);
  const [consent, setConsent] = useState(false);
  const [bad, setBad] = useState({ name: false, phone: false, email: false });
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ first: string; rows: [string, string][] } | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const setField = (key: keyof typeof initialFields) => (value: string) => {
    setF((prev) => ({ ...prev, [key]: value }));
    if (key === "name" || key === "phone" || key === "email") {
      setBad((b) => ({ ...b, [key]: false }));
    }
  };

  const viaIndex = Math.max(0, contactMethods.findIndex((m) => m.value === f.via));

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  function checkDetails() {
    const next = {
      name: !f.name.trim(),
      phone: !f.phone.trim() || !isValidPhone(f.phone),
      email: !f.email.trim() || !isValidEmail(f.email),
    };
    setBad(next);
    return !next.name && !next.phone && !next.email;
  }

  function goNext() {
    if (step === 1 && !service) {
      setError("Please choose a service to continue.");
      return;
    }
    if (step === 2 && !checkDetails()) {
      setError("Please enter your name, a valid phone number and a valid email.");
      return;
    }
    setError(null);
    setStep((s) => s + 1);
  }

  function goBack() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  async function send() {
    if (!consent) {
      setError("Please tick the box so we can contact you about this enquiry.");
      return;
    }
    setError(null);
    setSending(true);
    await submitQuote({
      service,
      property: f.property,
      name: f.name.trim(),
      company: f.company.trim(),
      phone: f.phone,
      email: f.email.trim(),
      area: f.area,
      via: f.via,
      message: f.msg,
      consent,
    });
    setDone({
      first: f.name.trim().split(" ")[0],
      rows: [
        ["Service", service],
        ["Property", f.property || "Not specified"],
        ["Contact via", f.via],
        ["Phone", "+971 " + f.phone],
      ],
    });
    setSending(false);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 3) goNext();
    else send();
  }

  function reset() {
    setF(initialFields);
    setService("");
    setConsent(false);
    setBad({ name: false, phone: false, email: false });
    setError(null);
    setStep(1);
    setDone(null);
  }

  /* ---------- success view ---------- */
  if (done) {
    return (
      <div className="c2-form">
        <div className="c2-done" role="status" tabIndex={-1} ref={doneRef}>
          <div className="c2-seal">
            <Check />
          </div>
          <h3 className="h">Request received</h3>
          <p>Thank you, {done.first}. Our team will be in touch to arrange your site visit.</p>
          <dl className="c2-summary">
            {done.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <button className="btn btn-ghost" type="button" onClick={reset}>
            Send another request
          </button>
        </div>
      </div>
    );
  }

  /* ---------- form view ---------- */
  return (
    <div className="c2-form">
      <form className="c2-qf" noValidate onSubmit={onSubmit}>
        <ol className="c2-stepper" aria-label="Progress">
          {stepLabels.map((label, i) => {
            const n = i + 1;
            return (
              <li
                key={label}
                className={cn("c2-step", n === step && "c2-step--on", n < step && "c2-step--done")}
                aria-current={n === step ? "step" : undefined}
              >
                <span className="c2-dot">{n < step ? <Check /> : n}</span>
                <span className="c2-lbl">{label}</span>
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <div className="c2-body">
            <div className="c2-title" aria-live="polite">
              Which service do you need?
              <small>Select one to continue.</small>
            </div>
            <div className="c2-tiles" role="radiogroup" aria-label="Service">
              {serviceOptions.map((o) => (
                <label className="c2-tile" key={o.value}>
                  <input
                    type="radio"
                    name="service"
                    value={o.value}
                    checked={service === o.value}
                    onChange={() => {
                      setService(o.value);
                      setError(null);
                    }}
                  />
                  <span className="c2-tile-box">
                    <img src={o.image} alt="" />
                    <span>{o.label}</span>
                  </span>
                  <span className="c2-tick" aria-hidden="true">
                    <Check />
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="c2-body">
            <div className="c2-title" aria-live="polite">
              Tell us about the property
              <small>Property type is optional. Name, phone and email are required.</small>
            </div>
            <div className="c2-pills" role="radiogroup" aria-label="Property type">
              {properties.map((p) => (
                <label className="c2-pill" key={p.value}>
                  <input
                    type="radio"
                    name="property"
                    value={p.value}
                    checked={f.property === p.value}
                    onChange={() => setField("property")(p.value)}
                  />
                  <span>
                    {p.icon}
                    {p.label}
                  </span>
                </label>
              ))}
            </div>
            <div className="c2-fields">
              <Field
                id="c2-name"
                name="name"
                label="Full name"
                icon={<User className="c2-lead" />}
                value={f.name}
                onValue={setField("name")}
                bad={bad.name}
                autoComplete="name"
                required
              />
              <Field
                id="c2-phone"
                name="phone"
                label="Phone number"
                icon={<Phone className="c2-lead" />}
                prefix="+971"
                value={f.phone}
                onValue={setField("phone")}
                bad={bad.phone}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                pattern="[0-9 ]{7,12}"
                required
              />
              <Field
                id="c2-email"
                name="email"
                label="Email address"
                icon={<Mail className="c2-lead" />}
                value={f.email}
                onValue={setField("email")}
                bad={bad.email}
                type="email"
                autoComplete="email"
                required
              />
              <Field
                id="c2-company"
                name="company"
                label="Company name (optional)"
                icon={<Building className="c2-lead" />}
                value={f.company}
                onValue={setField("company")}
                autoComplete="organization"
              />
              <Field
                id="c2-area"
                name="area"
                label="Property location"
                icon={<Pin className="c2-lead" />}
                value={f.area}
                onValue={setField("area")}
                autoComplete="address-level2"
                wide
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="c2-body">
            <div className="c2-title" aria-live="polite">
              How should we reach you?
              <small>Add any details that help us prepare your quotation.</small>
            </div>
            <div className="c2-recap">
              <span>{service}</span>
              {f.property && <span>{f.property}</span>}
            </div>
            <div className="c2-seg" role="radiogroup" aria-label="Preferred contact method">
              <span
                className="c2-thumb"
                aria-hidden="true"
                style={{ transform: `translateX(${viaIndex * 100}%)` }}
              ></span>
              {contactMethods.map((m) => (
                <label key={m.value}>
                  <input
                    type="radio"
                    name="via"
                    value={m.value}
                    checked={f.via === m.value}
                    onChange={() => setField("via")(m.value)}
                  />
                  <span>
                    {m.icon}
                    {m.value}
                  </span>
                </label>
              ))}
            </div>
            <div className="c2-field c2-field--ta">
              <textarea
                id="c2-msg"
                name="msg"
                maxLength={500}
                placeholder=" "
                value={f.msg}
                onChange={(e) => setField("msg")(e.target.value)}
              ></textarea>
              <label htmlFor="c2-msg">Project requirements (building size, floors, timing)</label>
              <span className="c2-count">{f.msg.length} / 500</span>
            </div>
            <label className="c2-consent">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>I agree to be contacted regarding my enquiry.</span>
            </label>
          </div>
        )}

        {error && (
          <p className="c2-err" role="alert">
            {error}
          </p>
        )}

        <div className="c2-actions">
          {step > 1 ? (
            <button type="button" className="btn btn-ghost" onClick={goBack}>
              <ArrowLeft />
              Back
            </button>
          ) : (
            <small>We only use your details to respond to this request.</small>
          )}
          <button className="btn btn-primary" type="submit" disabled={sending}>
            {step < 3 ? "Next" : sending ? "Sending" : "Send request"}
            <ArrowRight />
          </button>
        </div>
      </form>
    </div>
  );
}