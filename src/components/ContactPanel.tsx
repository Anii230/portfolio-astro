import { useState, type SyntheticEvent } from 'react';
import { Check, Copy, Mail, Send, AlertCircle } from 'lucide-react';

interface ContactPanelProps {
  email: string;
  formEndpoint: string | null;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPanel({ email, formEndpoint }: ContactPanelProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please include a message of at least 10 characters.';
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const body = `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`;
    return `mailto:${email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('idle');
      return;
    }

    if (formEndpoint) {
      setSubmitState('submitting');
      setStatusMessage('');
      try {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: senderEmail.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Form service returned status ${res.status}`);
        }
        setSubmitState('success');
        setStatusMessage('Message delivered successfully. Thank you for reaching out.');
        setName('');
        setSenderEmail('');
        setSubject('');
        setMessage('');
      } catch (err) {
        setSubmitState('error');
        setStatusMessage(
          err instanceof Error
            ? `Delivery failed (${err.message}). Please use the direct email link instead.`
            : 'Delivery failed. Please use the direct email link instead.'
        );
      }
      return;
    }

    // No external form backend configured: open pre-filled email client honestly
    window.location.href = buildMailtoUrl();
    setSubmitState('success');
    setStatusMessage(
      `Opened your default email client with a pre-filled draft to ${email}.`
    );
  };

  const handleCopyDraft = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    const formatted = `To: ${email}\nSubject: ${subject.trim()}\nFrom: ${name.trim()} <${senderEmail.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Direct Email Action Bar */}
      <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="eyebrow">Direct Email</p>
          <a
            href={`mailto:${email}`}
            className="mt-1 inline-block font-mono text-base sm:text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)] no-underline break-all"
          >
            {email}
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--accent-text)] no-underline hover:bg-[var(--accent-hover)]"
          >
            <Mail size={14} aria-hidden="true" />
            <span>Open Mail Client</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check size={14} aria-hidden="true" className="text-[var(--status-verified)]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Validated Inquiry Composer */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-7 space-y-5"
      >
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight text-[var(--text)]">
            {formEndpoint ? 'Send a Message' : 'Structured Inquiry Composer'}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {formEndpoint
              ? 'Validated message delivery via configured form provider.'
              : 'This static site does not run a custom mail server. Validating and submitting opens a pre-filled draft in your email client, or you can copy the formatted inquiry.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-err' : undefined}
              placeholder="Your name"
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/45 px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.name && (
              <p id="contact-name-err" className="flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
                <AlertCircle size={12} aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-err' : undefined}
              placeholder="you@example.com"
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/45 px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.email && (
              <p id="contact-email-err" className="flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
                <AlertCircle size={12} aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
            placeholder="Engineering role, research collaboration, or technical inquiry"
            className="w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/45 px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          {errors.subject && (
            <p id="contact-subject-err" className="flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
              <AlertCircle size={12} aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-err' : undefined}
            placeholder="Share context about the opportunity, project, or question..."
            className="w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/45 px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
          />
          {errors.message && (
            <p id="contact-message-err" className="flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
              <AlertCircle size={12} aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`border p-3 font-mono text-xs ${
              submitState === 'error'
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--status-verified)]/40 bg-[var(--status-verified-bg)] text-[var(--status-verified)]'
            }`}
          >
            {statusMessage}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
          >
            <Send size={13} aria-hidden="true" />
            <span>
              {submitState === 'submitting'
                ? 'Sending...'
                : formEndpoint
                  ? 'Send Message'
                  : 'Compose in Mail Client'}
            </span>
          </button>

          {!formEndpoint && (
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {copiedDraft ? (
                <>
                  <Check size={13} aria-hidden="true" className="text-[var(--status-verified)]" />
                  <span>Draft Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  <span>Copy Formatted Inquiry</span>
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
