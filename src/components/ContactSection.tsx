import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { portfolioConfig, type ContactTopic } from '../config/portfolio';
import { Reveal } from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface ContactSectionProps {
  selectedTopic: ContactTopic;
  onTopicChange: (topic: ContactTopic) => void;
}

export function ContactSection({ selectedTopic, onTopicChange }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    subject: string;
    body: string;
    mailtoUrl: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Clear previous submission notice when topic is switched from NITHINK CTA buttons
  useEffect(() => {
    setSubmittedPayload(null);
  }, [selectedTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.person.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyDraft = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${portfolioConfig.person.email}\nSubject: ${submittedPayload.subject}\n\n${submittedPayload.body}`,
      );
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');

    const subject = `[${selectedTopic}] Inquiry from ${trimmedName}`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Topic: ${selectedTopic}`,
      '',
      trimmedMessage,
    ].join('\n');

    const mailtoUrl = `mailto:${portfolioConfig.person.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedPayload({ subject, body, mailtoUrl });

    // Trigger user's default mail client cleanly without popup blocking
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct Channels */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Contact</p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F1419] sm:text-4xl dark:text-[#F4F5F7]"
            >
              {portfolioConfig.contact.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
              {portfolioConfig.contact.subtext}
            </p>

            <div className="mt-8 space-y-3">
              {/* Direct Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#11151B]">
                <a
                  href={`mailto:${portfolioConfig.person.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#0F1419] transition-colors hover:text-orange-600 dark:text-[#F4F5F7] dark:hover:text-orange-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                  <span className="truncate">{portfolioConfig.person.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-orange-500/60 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-orange-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={portfolioConfig.person.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-[#0F1419] transition-colors hover:border-orange-500/60 hover:text-orange-600 dark:border-zinc-800 dark:bg-[#11151B] dark:text-[#F4F5F7] dark:hover:border-orange-500/60 dark:hover:text-orange-400"
              >
                <span className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-zinc-600 dark:text-zinc-400" />
                  <span>LinkedIn — Nithin Kumar Y</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              </a>

              {/* GitHub */}
              <a
                href={portfolioConfig.person.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-[#0F1419] transition-colors hover:border-orange-500/60 hover:text-orange-600 dark:border-zinc-800 dark:bg-[#11151B] dark:text-[#F4F5F7] dark:hover:border-orange-500/60 dark:hover:text-orange-400"
              >
                <span className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 shrink-0 text-zinc-600 dark:text-zinc-400" />
                  <span>GitHub — Nithin-Kumar-Y</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Right column: Simple Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#11151B]"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0F1419] dark:text-[#F4F5F7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1419] placeholder:text-zinc-400 transition-colors focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-[#090B0E] dark:text-[#F4F5F7] dark:placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0F1419] dark:text-[#F4F5F7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1419] placeholder:text-zinc-400 transition-colors focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-[#090B0E] dark:text-[#F4F5F7] dark:placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-[#0F1419] dark:text-[#F4F5F7]"
                >
                  Regarding
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={selectedTopic}
                  onChange={(e) => onTopicChange(e.target.value as ContactTopic)}
                  className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1419] transition-colors focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-[#090B0E] dark:text-[#F4F5F7]"
                >
                  {portfolioConfig.contact.topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0F1419] dark:text-[#F4F5F7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about your project, club interest, or question."
                  className="mt-1.5 block w-full resize-y rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1419] placeholder:text-zinc-400 transition-colors focus:border-orange-500 focus:outline-none dark:border-zinc-700 dark:bg-[#090B0E] dark:text-[#F4F5F7] dark:placeholder:text-zinc-500"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="mt-4 text-sm font-medium text-red-600 dark:text-red-400">
                  {errorMessage}
                </p>
              )}

              {submittedPayload && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-orange-500/35 bg-orange-500/10 p-4 text-sm text-zinc-800 dark:text-zinc-200"
                >
                  <p className="font-medium text-[#0F1419] dark:text-[#F4F5F7]">
                    Email draft ready for {portfolioConfig.person.email}
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    Your default mail app should open with this message pre-filled. If you use
                    webmail, you can copy the formatted draft below.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedPayload.mailtoUrl}
                      className="text-xs font-semibold text-orange-600 underline underline-offset-4 hover:text-orange-700 dark:text-orange-400"
                    >
                      Open in mail app
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-[#0F1419] dark:text-zinc-300 dark:hover:text-white"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                          <span>Draft copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy formatted draft</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:bg-orange-500 dark:text-zinc-950 dark:hover:bg-orange-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Direct to {portfolioConfig.person.email}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
