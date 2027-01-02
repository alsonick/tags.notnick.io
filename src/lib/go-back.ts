import { MouseEvent } from 'react';

// The parts of the Navigation API used here, TypeScript doesn't ship types for it yet.
interface NavigationEntry {
  url: string | null;
  index: number;
  key: string;
}

interface NavigationApi {
  currentEntry: NavigationEntry | null;
  entries: () => NavigationEntry[];
  traverseTo: (key: string) => void;
}

const pathOf = (entry: NavigationEntry) => (entry.url ? new URL(entry.url).pathname : null);

// Click handler for a link to the home page that goes to the previous page on the site instead, if there is one.
// Without one (or in browsers without the Navigation API) the link works as usual and goes home.
export const goBack = (event: MouseEvent<HTMLAnchorElement>) => {
  // Leave "open in new tab" clicks alone.
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const navigation = (window as unknown as { navigation?: NavigationApi }).navigation;
  const current = navigation?.currentEntry;
  if (!navigation || !current) return;

  // entries() only has pages from this site, so this never sends anyone back to e.g. a search engine.
  // Entries with the same path are skipped, those are jumps to a #section of the current page.
  const previous = navigation
    .entries()
    .slice(0, current.index)
    .reverse()
    .find((entry) => pathOf(entry) !== window.location.pathname);
  if (!previous) return;

  event.preventDefault();
  navigation.traverseTo(previous.key);
};
