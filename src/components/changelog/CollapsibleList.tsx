import { Children, isValidElement, ReactNode, useId, useRef, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { cn } from '@/lib/utils';

// Keep in sync with the nth-child(n+5) classes below.
const VISIBLE_ITEMS = 4;

// Bullets sit centered under the section icon, with the text lined up under the heading.
const listClassName = `mt-3 flex flex-col gap-2 [&>li]:relative [&>li]:pl-10 [&>li]:before:absolute
  [&>li]:before:left-[11px] [&>li]:before:top-[0.65em] [&>li]:before:h-1.5 [&>li]:before:w-1.5
  [&>li]:before:rounded-full [&>li]:before:bg-gray-300 dark:[&>li]:before:bg-neutral-600`;

// Bullet list that only shows the first few points of a long section until it's expanded.
export const CollapsibleList = ({ children }: { children?: ReactNode }) => {
  const [expanded, setExpanded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const hiddenCount = Children.toArray(children).filter(isValidElement).length - VISIBLE_ITEMS;
  // Hiding a single point would save no space, the button takes up just as much.
  const collapsible = hiddenCount > 1;

  const toggle = () => {
    setExpanded(!expanded);
    // Collapsing pulls the page up, so make sure the reader doesn't lose their place.
    if (expanded) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: 'nearest' }));
  };

  return (
    <>
      {/* Hidden points are only hidden with CSS, so they stay in the HTML for search engines. */}
      <ul
        className={cn(
          listClassName,
          collapsible && !expanded && '[&>li:nth-child(n+5)]:hidden',
          collapsible &&
            expanded &&
            '[&>li:nth-child(n+5)]:duration-300 motion-safe:[&>li:nth-child(n+5)]:animate-in motion-safe:[&>li:nth-child(n+5)]:fade-in-0'
        )}
        id={listId}
      >
        {children}
      </ul>
      {collapsible ? (
        <button
          className="ml-10 mt-3 flex scroll-mt-32 items-center gap-1 rounded text-sm font-medium text-gray-500 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 dark:text-gray-400 dark:hover:text-white"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={toggle}
          ref={buttonRef}
          type="button"
        >
          {expanded ? 'Show less' : `Show ${hiddenCount} more`}
          <FiChevronDown className={cn('transition-transform duration-200', expanded && 'rotate-180')} />
        </button>
      ) : null}
    </>
  );
};
