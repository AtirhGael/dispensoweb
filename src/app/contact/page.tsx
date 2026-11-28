'use client';

import * as React from 'react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Send, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Contact — a single form, no spam. There is no backend: on submit the form
 * opens WhatsApp (the Vellora Group sales line) with the message pre-filled,
 * and offers the same message by email as a fallback. Nothing is stored on
 * this website.
 */
const WHATSAPP_NUMBER = '237650292489';
const CONTACT_EMAIL = 'contact@velloragroup.tech';

type Sent = { whatsappUrl: string; mailtoUrl: string };

function buildMessage(form: FormData, subject: string | null) {
  const get = (key: string) => String(form.get(key) ?? '').trim();
  const lines = [
    'Hello, I am writing about Dispenso.',
    subject === 'pricing' ? 'Subject: pricing / quote' : null,
    '',
    `Name: ${get('name')}`,
    `Email: ${get('email')}`,
    get('pharmacy') ? `Pharmacy / organisation: ${get('pharmacy')}` : null,
    get('role') ? `Role: ${get('role')}` : null,
    '',
    get('message'),
  ].filter((line) => line !== null);
  return lines.join('\n').trim();
}

export default function ContactPage() {
  const [sent, setSent] = React.useState<Sent | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = new URLSearchParams(window.location.search).get('subject');
    const text = buildMessage(new FormData(e.currentTarget), subject);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const mailSubject = subject === 'pricing' ? 'Dispenso quote request' : 'Dispenso enquiry';
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(text)}`;
    // Opened straight from the submit click so pop-up blockers allow it.
    window.open(whatsappUrl, '_blank', 'noopener');
    setSent({ whatsappUrl, mailtoUrl });
  }

  return (
    <div className="pt-28 lg:pt-36 pb-20">
      <Container className="grid lg:grid-cols-12 gap-12">
        {/* Left column — context */}
        <div className="lg:col-span-5">
          <Reveal>
            <Badge tone="ink" dot>Get in touch</Badge>
            <h1 className="mt-4 text-display-lg text-ink-900">
              Talk to a human.
            </h1>
            <p className="mt-5 text-lg text-ink-600 leading-relaxed max-w-md">
              We&rsquo;re a small team in Bamenda, Cameroon. You won&rsquo;t reach a chatbot or a
              first-line ticket triager. Expect a reply within one business day.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 space-y-6 text-[14.5px] text-ink-700">
            <div>
              <div className="text-eyebrow uppercase text-ink-500">Email</div>
              <a
                className="mt-1 inline-block font-medium text-ink-900 underline-offset-4 hover:underline"
                href="mailto:contact@velloragroup.tech"
              >
                contact@velloragroup.tech
              </a>
            </div>
            <div>
              <div className="text-eyebrow uppercase text-ink-500">Sales</div>
              <a
                className="mt-1 inline-block font-medium text-ink-900 underline-offset-4 hover:underline"
                href="mailto:contact@velloragroup.tech"
              >
contact@velloragroup.tech
              </a>
            </div>
            <div>
              <div className="text-eyebrow uppercase text-ink-500">Security disclosures</div>
              <a
                className="mt-1 inline-block font-medium text-ink-900 underline-offset-4 hover:underline"
                href="mailto:contact@velloragroup.tech"
              >
contact@velloragroup.tech
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right column — form */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="card p-8 md:p-10">
              {sent ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-10 w-10 text-brand-500 mx-auto" />
                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink-900">
                    Press send in WhatsApp to reach us.
                  </h2>
                  <p className="mt-3 text-[15px] text-ink-600 max-w-md mx-auto leading-relaxed">
                    Your message is ready in WhatsApp. It reaches us once you press send there,
                    and we reply within one business day.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={sent.whatsappUrl}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex h-11 items-center rounded-lg bg-ink-900 px-5 text-[14px] font-medium text-white hover:bg-ink-800"
                    >
                      Open WhatsApp again
                    </a>
                    <a
                      href={sent.mailtoUrl}
                      className="inline-flex h-11 items-center rounded-lg px-5 text-[14px] font-medium text-ink-900 ring-1 ring-ink-200 hover:ring-ink-400"
                    >
                      Send by email instead
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field name="name"        label="Name"        required />
                    <Field name="email" type="email" label="Email" required />
                  </div>
                  <Field name="pharmacy" label="Pharmacy / organisation" />
                  <Field name="role"     label="Your role"  placeholder="Pharmacist, Owner, IT Lead…" />
                  <TextArea name="message" label="What's on your mind?" rows={5} required />

                  <Button
                    type="submit"
                    size="lg"
                    variant="primary"
                    iconRight={<Send className="h-4 w-4" />}
                    className="w-full sm:w-auto"
                  >
                    Send on WhatsApp
                  </Button>

                  <p className="text-[11px] text-ink-500 leading-relaxed">
                    Opens WhatsApp with your message ready to send to +237 650 29 24 89.
                    We use your details only to reply. No marketing emails, no
                    third-party tracking, no list rental — ever.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}

/* ─── form primitives (local — these only appear here) ─────────── */

function Field({
  name,
  label,
  type = 'text',
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-[13px] font-medium text-ink-700 mb-1.5">
        {label}
        {required && <span className="text-brand-700 ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={cn(
          'w-full h-11 px-3.5 rounded-lg bg-white ring-1 ring-ink-200 text-[14px]',
          'placeholder:text-ink-400 text-ink-900',
          'focus:outline-none focus:ring-2 focus:ring-ink-900',
          'transition-all',
        )}
      />
    </div>
  );
}

function TextArea({
  name,
  label,
  required,
  rows = 4,
}: {
  name: string;
  label: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-[13px] font-medium text-ink-700 mb-1.5">
        {label}
        {required && <span className="text-brand-700 ml-1">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        className={cn(
          'w-full px-3.5 py-2.5 rounded-lg bg-white ring-1 ring-ink-200 text-[14px]',
          'placeholder:text-ink-400 text-ink-900 resize-none',
          'focus:outline-none focus:ring-2 focus:ring-ink-900',
          'transition-all',
        )}
      />
    </div>
  );
}
