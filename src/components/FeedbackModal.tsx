import { FiAlertCircle, FiCheck, FiLoader, FiMail, FiSend } from 'react-icons/fi';
import { FEEDBACK_OPTIONS } from '@/lib/feedback/feedback-options';
import { CharacterLimit } from './CharacterLimit';
import { Input, fieldClassName } from './Input';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { Select } from './Select';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './shadcn/dialog';

export const FEEDBACK_BODY_CHARACTER_LIMIT = 500;

// How long the thank-you screen stays up before the dialog closes itself.
const SUCCESS_DISMISS_DELAY = 3000;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const labelClassName = 'text-sm font-medium text-black dark:text-white';
const compactFieldClassName = 'h-9 px-3 text-sm';

export const FeedbackModal = ({ open, onOpenChange }: Props) => {
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [category, setCategory] = useState(FEEDBACK_OPTIONS[0].label);
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const showEmailError = emailTouched && email.length > 0 && !isValidEmail;
  const canSubmit = isValidEmail && body.trim().length > 0 && !submitting;

  useEffect(() => {
    // Close the thank-you screen on its own after a few seconds.
    if (!open || !success) return;

    const timeout = setTimeout(() => onOpenChange(false), SUCCESS_DISMISS_DELAY);
    return () => clearTimeout(timeout);
  }, [open, success, onOpenChange]);

  useEffect(() => {
    // Go back to the form once the closing animation has finished, so the next open starts fresh.
    if (open) return;

    const timeout = setTimeout(() => {
      setSuccess(false);
      setError('');
    }, 200);
    return () => clearTimeout(timeout);
  }, [open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, category, feedback: body }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      setEmail('');
      setEmailTouched(false);
      setCategory(FEEDBACK_OPTIONS[0].label);
      setBody('');
      setSuccess(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn('max-h-[calc(100dvh-2rem)] max-w-md gap-4 overflow-y-auto p-5', success && 'w-fit px-10')}
      >
        {success ? (
          <div className="flex flex-col items-center py-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 dark:bg-brand-500/15">
              <FiCheck className="text-3xl text-brand-700 dark:text-brand-400" />
            </div>
            <DialogTitle className="mt-4 tracking-tight">Thanks for the feedback!</DialogTitle>
            <DialogDescription className="mt-1">We&apos;ve received your message.</DialogDescription>
          </div>
        ) : (
          <>
            <DialogHeader className="gap-0 pr-8">
              <DialogTitle className="font-semibold tracking-normal">Share your feedback</DialogTitle>
              <DialogDescription className="text-sm">Found a bug or have an idea?</DialogDescription>
            </DialogHeader>

            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className={labelClassName}>Email</span>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-neutral-500" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setEmailTouched(true)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={showEmailError}
                    required
                    className={cn(
                      compactFieldClassName,
                      'pl-9',
                      showEmailError &&
                        'border-red-400 focus:border-red-500 focus:ring-red-500/15 dark:border-red-500/60'
                    )}
                  />
                </div>
                {showEmailError ? (
                  <span className="text-sm text-red-600 dark:text-red-400">Enter a valid email address.</span>
                ) : null}
              </label>

              <label className="flex flex-col gap-1">
                <span className={labelClassName}>What&apos;s this about?</span>
                <Select
                  className={cn(compactFieldClassName, 'pr-9')}
                  value={category}
                  onChange={setCategory}
                  options={FEEDBACK_OPTIONS.map(({ label }) => ({ value: label, text: label }))}
                />
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className={labelClassName}>Feedback</span>
                  <CharacterLimit count={body.length} limit={FEEDBACK_BODY_CHARACTER_LIMIT} />
                </div>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  onKeyDown={(e) => {
                    // Cmd/Ctrl + Enter sends the form.
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault();
                      formRef.current?.requestSubmit();
                    }
                  }}
                  placeholder="Tell us what's on your mind..."
                  maxLength={FEEDBACK_BODY_CHARACTER_LIMIT}
                  rows={4}
                  required
                  className={cn(fieldClassName, compactFieldClassName, 'h-auto resize-none py-2')}
                />
              </label>

              {error ? (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400">
                  <FiAlertCircle className="shrink-0" />
                  {error}
                </div>
              ) : null}

              <div className="flex items-center justify-end gap-2 pt-1">
                <span className="mr-auto text-xs text-gray-400 dark:text-neutral-500">
                  <kbd className="font-sans">⌘/Ctrl</kbd> + <kbd className="font-sans">Enter</kbd> to send
                </span>
                <DialogClose asChild>
                  <Button type="button" variant="secondary" className="text-sm">
                    Cancel
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={!canSubmit} className="min-w-20 text-sm disabled:opacity-40">
                  {submitting ? (
                    <>
                      <FiLoader className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send
                      <FiSend />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
