import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Lock, Mail, Phone as PhoneIcon, ShieldCheck, Clock3 } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './ContactForm.css';

const INTERESTS = ['Guard Services', 'Dignitary / VIP Protection', 'Platform / SaaS', 'General Information'] as const;

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  location: string;
  interest: (typeof INTERESTS)[number] | '';
  message: string;
  preferredContact: 'Email' | 'Phone' | '';
}

const INITIAL_STATE: FormState = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  location: '',
  interest: '',
  message: '',
  preferredContact: '',
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d][\d\s().-]{6,}$/;

function validate(form: FormState): Errors {
  const errors: Errors = {};

  if (!form.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!form.email.trim()) {
    errors.email = 'Please enter an email address.';
  } else if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.interest) errors.interest = 'Please select an area of interest.';
  if (!form.message.trim()) errors.message = 'Please describe your service need.';
  if (!form.preferredContact) errors.preferredContact = 'Please select a preferred contact method.';

  if (form.phone.trim() && !PHONE_RE.test(form.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (form.preferredContact === 'Phone' && !form.phone.trim()) {
    errors.phone = 'A phone number is required for phone contact.';
  }

  return errors;
}

function ContactFormFields() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');

    // TODO(backend): replace with a real submission — e.g. POST to an API route that
    // relays the payload to Outlook/email and/or persists it in a database.
    // Do not log or store this payload client-side beyond this in-memory submit.
    window.setTimeout(() => {
      setStatus('success');
      setForm(INITIAL_STATE);
    }, 900);
  }

  if (status === 'success') {
    return (
      <div className="oa-contact__success" role="status">
        <CheckCircle2 size={40} />
        <h3>Thank you.</h3>
        <p>Your information has been received and will be routed to the Officers Assist team for follow-up.</p>
        <button type="button" className="oa-btn oa-btn--secondary oa-btn--sm" onClick={() => setStatus('idle')}>
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form className="oa-contact__form" noValidate onSubmit={handleSubmit}>
      <div className="oa-contact__row">
        <Field label="Full Name" error={errors.fullName}>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            autoComplete="name"
          />
        </Field>
        <Field label="Organization / Company" optional>
          <input
            type="text"
            value={form.organization}
            onChange={(e) => update('organization', e.target.value)}
            autoComplete="organization"
          />
        </Field>
      </div>

      <div className="oa-contact__row">
        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            autoComplete="email"
          />
        </Field>
        <Field label="Phone" error={errors.phone} optional={form.preferredContact !== 'Phone'}>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            autoComplete="tel"
          />
        </Field>
      </div>

      <Field label="Location / City" optional>
        <input
          type="text"
          value={form.location}
          onChange={(e) => update('location', e.target.value)}
          autoComplete="address-level2"
        />
      </Field>

      <Field label="I'm interested in" error={errors.interest}>
        <div className="oa-contact__pills">
          {INTERESTS.map((option) => (
            <button
              type="button"
              key={option}
              className={`oa-contact__pill${form.interest === option ? ' is-active' : ''}`}
              onClick={() => update('interest', option)}
              aria-pressed={form.interest === option}
            >
              {option}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Message / Service Need" error={errors.message}>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Tell us about the protection service you need, timing, and any relevant details."
        />
      </Field>

      <Field label="Preferred Contact Method" error={errors.preferredContact}>
        <div className="oa-contact__radios">
          <label className={`oa-contact__radio${form.preferredContact === 'Email' ? ' is-active' : ''}`}>
            <input
              type="radio"
              name="preferredContact"
              checked={form.preferredContact === 'Email'}
              onChange={() => update('preferredContact', 'Email')}
            />
            <Mail size={16} /> Email
          </label>
          <label className={`oa-contact__radio${form.preferredContact === 'Phone' ? ' is-active' : ''}`}>
            <input
              type="radio"
              name="preferredContact"
              checked={form.preferredContact === 'Phone'}
              onChange={() => update('preferredContact', 'Phone')}
            />
            <PhoneIcon size={16} /> Phone
          </label>
        </div>
      </Field>

      <button type="submit" className="oa-btn oa-btn--primary oa-btn--block" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting…' : 'Submit Request'}
      </button>

      <p className="oa-contact__disclaimer">
        <Lock size={13} /> Shared only to route your request to the Officers Assist team for follow-up.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  optional,
  children,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="oa-contact__field">
      <span className="oa-contact__label">
        {label}
        {optional && <span className="oa-contact__optional"> (optional)</span>}
      </span>
      {children}
      {error && (
        <span className="oa-contact__error" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

const REASSURANCES = [
  {
    icon: ShieldCheck,
    title: 'Handled with care',
    copy: 'Your details are used only to follow up on your request and coordinate next steps.',
  },
  {
    icon: Clock3,
    title: 'A real person follows up',
    copy: 'The Officers Assist team reviews every request and reaches out using your preferred method.',
  },
];

export default function ContactForm() {
  return (
    <section id="contact" className="oa-section oa-contact">
      <div className="oa-container oa-contact__layout">
        <Reveal className="oa-contact__intro">
          <span className="oa-eyebrow">Get In Touch</span>
          <h2 className="oa-title">Let&rsquo;s Protect What Matters</h2>
          <p className="oa-lede">
            Interested in Officers Assist? Share a few details and the team will follow up.
          </p>

          <ul className="oa-contact__reassure">
            {REASSURANCES.map(({ icon: Icon, title, copy }) => (
              <li key={title}>
                <Icon size={18} />
                <div>
                  <p className="oa-contact__reassure-title">{title}</p>
                  <p className="oa-contact__reassure-copy">{copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="oa-contact__card">
          <ContactFormFields />
        </Reveal>
      </div>
    </section>
  );
}
