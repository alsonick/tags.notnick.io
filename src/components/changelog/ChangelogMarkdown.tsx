import { AlertCircle, Bug, RefreshCw, Sparkles, TrendingUp } from 'lucide-react';
import { Children, ReactNode } from 'react';
import ReactMarkdown, { Components } from 'react-markdown';
import { CollapsibleList } from './CollapsibleList';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const textFromChildren = (children: ReactNode): string =>
  Children.toArray(children)
    .map((child) => (typeof child === 'string' ? child : ''))
    .join('');

// The first match wins, and anything unmatched (e.g. "What's new") falls back to DEFAULT_SECTION.
const SECTION_STYLES = [
  {
    keyword: 'break',
    icon: AlertCircle,
    className: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',
  },
  {
    keyword: 'fix',
    icon: Bug,
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    keyword: 'improve',
    icon: TrendingUp,
    className: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400',
  },
  {
    keyword: 'change',
    icon: RefreshCw,
    className: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  },
];

const DEFAULT_SECTION = {
  icon: Sparkles,
  className: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
};

// Gives a section an icon and color based on its heading, e.g. "Bug fixes" gets an amber bug.
const SectionIcon = ({ heading }: { heading: string }) => {
  const text = heading.toLowerCase();
  const { icon: Icon, className } = SECTION_STYLES.find(({ keyword }) => text.includes(keyword)) ?? DEFAULT_SECTION;

  return (
    <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg', className)}>
      <Icon className="h-4 w-4" />
    </span>
  );
};

// Defined once so re-renders don't remount the lists and lose their expanded state.
const MARKDOWN_COMPONENTS: Components = {
  h2: ({ children }) => (
    <h2 className="mt-10 flex items-center gap-3 text-lg font-semibold text-black first:mt-0 dark:text-white">
      <SectionIcon heading={textFromChildren(children)} />
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="text-base font-semibold text-black dark:text-white mt-6 ml-10">{children}</h3>,
  p: ({ children }) => <p className="mt-4 first:mt-0">{children}</p>,
  ul: ({ children }) => <CollapsibleList>{children}</CollapsibleList>,
  ol: ({ children }) => <ol className="mt-3 ml-10 flex list-decimal flex-col gap-2">{children}</ol>,
  li: ({ children }) => <li>{children}</li>,
  code: ({ children }) => (
    <code className="inline-block max-w-full rounded-md border bg-gray-50 px-1.5 font-mono text-[0.875em] leading-normal text-gray-800 dark:bg-neutral-900 dark:text-gray-200">
      {children}
    </code>
  ),
  a: ({ href, children }) => (
    <Link className="link" href={href ?? '#'}>
      {children}
    </Link>
  ),
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ src, alt }) => (
    <img
      className="mt-6 w-full h-auto rounded-lg border shadow-sm"
      src={typeof src === 'string' ? src : ''}
      alt={alt ?? ''}
    />
  ),
};

export const ChangelogMarkdown = ({ content }: { content: string }) => {
  return (
    <div className="leading-relaxed">
      <ReactMarkdown components={MARKDOWN_COMPONENTS}>{content}</ReactMarkdown>
    </div>
  );
};
