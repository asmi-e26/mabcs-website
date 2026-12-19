"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { useQuote } from "@/context/QuoteContext";
import { multipleService, services } from "@/data/services";
import { cn } from "@/lib/cn";
import { submitQuote } from "@/lib/submitQuote";
import { isValidEmail, isValidPhone } from "@/lib/validators";
import {
  ArrowRight,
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
  Building
} from "@/components/ui/Icons";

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
  phone: "",
  email: "",
  area: "",
  via: "Call",
  msg: "",
  company: "",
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
    <div className={cn("fl", prefix && "has-pre", bad && "bad", wide && "full")}>
      {icon}
      {prefix && (
        <span className="pre" aria-hidden="true">
          {prefix}
        </span>
      )}
      <input id={id} value={value} onChange={(e) => onValue(e.target.value)} placeholder=" " {...input} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default function QuoteForm() {
  const { service, setService } = useQuote();
  const [f, setF] = useState(initialFields);
  const [bad, setBad] = useState({ name: false, phone: false, email: false });
  const [showError, setShowError] = useState(false);
  const [sending, setSending] = useState(false);
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState<{ first: string; rows: [string, string][] } | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof typeof initialFields) => (value: string) =>
    setF((prev) => ({ ...prev, [key]: value }));

  // ---- progress meter (same logic as the prototype) ----
  const groupDone = {
    service: !!service,
    property: !!f.property,
    details: !!(f.name.trim() && f.phone.trim() && f.email && isValidEmail(f.email)),
    contact: !!f.via,
  };
  const doneCount = Object.values(groupDone).filter(Boolean).length;
  const percent = Math.round(((doneCount + (f.msg.trim() ? 1 : 0)) / 5) * 100);
  const viaIndex = contactMethods.findIndex((m) => m.value === f.via);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextBad = {
      name: !f.name.trim(),
      phone: !f.phone.trim() || !isValidPhone(f.phone),
      email: !f.email.trim() || !isValidEmail(f.email),
    };
    setBad(nextBad);
    const ok = !!service && consent && !nextBad.name && !nextBad.phone && !nextBad.email;
    setShowError(!ok);
    if (!ok) return;

    setSending(true);
    await submitQuote({
      service,
      property: f.property,
      name: f.name.trim(),
      company: f.company.trim(), consent,
      phone: f.phone,
      email: f.email.trim(),
      area: f.area,
      via: f.via,
      message: f.msg,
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

  function reset() {
    setF(initialFields);
    setService("");
    setConsent(false);
    setBad({ name: false, phone: false, email: false });
    setDone(null);
  }

  return (
    <div className="c-form">
      <form id="quote" noValidate onSubmit={onSubmit} style={done ? { display: "none" } : undefined}>
        <div className="meter" aria-hidden="true">
          <span className="meter-label">
            Request <b>{percent}%</b> complete
          </span>
          <span className="bar">
            <i style={{ width: percent + "%" }}></i>
          </span>
        </div>

        <fieldset className={cn("group", groupDone.service && "done")}>
          <legend className="g-title">
            <span className="dot">1</span>Which service?
          </legend>
          <div className="svc-pick">
            {serviceOptions.map((o) => (
              <label className="pick" key={o.value}>
                <input
                  type="radio"
                  name="service"
                  value={o.value}
                  checked={service === o.value}
                  onChange={() => setService(o.value)}
                />
                <span className="pick-box">
                  <img src={o.image} alt="" />
                  <span>{o.label}</span>
                </span>
                <span className="tick" aria-hidden="true">
                  <Check />
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={cn("group", groupDone.property && "done")}>
          <legend className="g-title">
            <span className="dot">2</span>Property type
          </legend>
          <div className="pills">
            {properties.map((p) => (
              <label className="pill" key={p.value}>
                <input
                  type="radio"
                  name="property"
                  value={p.value}
                  checked={f.property === p.value}
                  onChange={() => set("property")(p.value)}
                />
                <span>
                  {p.icon}
                  {p.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={cn("group", groupDone.details && "done")}>
          <legend className="g-title">
            <span className="dot">3</span>Your details
          </legend>
          <div className="fields two">
            <Field
              id="f-name"
              name="name"
              label="Full name"
              icon={<User className="lead-ic" />}
              value={f.name}
              onValue={set("name")}
              bad={bad.name}
              autoComplete="name"
              required
            />
            <Field id="f-company" name="company" label="Company name"
  icon={<Building className="lead-ic" />} value={f.company} onValue={set("company")}
  autoComplete="organization" />
            <Field
              id="f-phone"
              name="phone"
              label="Phone number"
              icon={<Phone className="lead-ic" />}
              prefix="+971"
              value={f.phone}
              onValue={set("phone")}
              bad={bad.phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              pattern="[0-9 ]{7,12}"
              required
            />
            <Field
              id="f-email"
              name="email"
              label="Email address"
              icon={<Mail className="lead-ic" />}
              value={f.email}
              onValue={set("email")}
              bad={bad.email}
              type="email"
              autoComplete="email"
              required
            />
            <Field
              id="f-area"
              name="area"
              label="Property location"
              icon={<Pin className="lead-ic" />}
              value={f.area}
              wide
              onValue={set("area")}
              autoComplete="address-level2"
            />
          </div>
        </fieldset>

        <fieldset className={cn("group", groupDone.contact && "done")}>
          <legend className="g-title">
            <span className="dot">4</span>Best way to reach you
          </legend>
          <div className="seg" id="seg">
            <span
              className="thumb"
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
                  onChange={() => set("via")(m.value)}
                />
                <span>
                  {m.icon}
                  {m.value}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="group">
          <div className="fl ta">
            <textarea
              id="f-msg"
              name="msg"
              maxLength={500}
              placeholder=" "
              value={f.msg}
              onChange={(e) => set("msg")(e.target.value)}
            ></textarea>
            <label htmlFor="f-msg">Project requirements (building size, floors, timing)</label>
            <span className="count">{f.msg.length} / 500</span>
          </div>
        </div>
<label className="consent">
  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
  <span>I agree to be contacted regarding my enquiry.</span>
</label>
        <p className="err" id="err" role="alert" style={showError ? { display: "block" } : undefined}>
          Please choose a service, fill in your name, phone and email, and tick the consent box.
        </p>

        <div className="submit-row">
          <small>We only use your details to respond to this request.</small>
          <button className="btn btn-primary" type="submit" disabled={sending}>
            {sending ? "Sending… " : "Send request "}
            <ArrowRight />
          </button>
        </div>
      </form>

      <div
        className="done-card"
        id="doneCard"
        role="status"
        tabIndex={-1}
        ref={doneRef}
        style={done ? { display: "block" } : undefined}
      >
        <div className="seal">
          <Check />
        </div>
        <h3 className="h">Request received</h3>
        <p>
          Thank you{done ? ", " + done.first : ""}. Our team will be in touch to arrange your site
          visit.
        </p>
        <dl className="summary">
          {done?.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div>
          <button className="btn btn-ghost" type="button" onClick={reset}>
            Send another request
          </button>
        </div>
      </div>
    </div>
  );
}
