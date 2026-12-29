import { IconType } from 'react-icons';

export interface InfoCard {
  icon: IconType;
  label: string;
  value: string;
}

// Row of label/value cards shown under a page title.
export const InfoCards = ({ cards }: { cards: InfoCard[] }) => {
  return (
    <div className="mt-6 grid grid-cols-3 gap-4">
      {cards.map(({ icon: Icon, label, value }) => (
        <div key={label} className="surface p-4">
          <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500">
            <Icon className="text-base" />
            <span className="text-sm font-semibold uppercase tracking-wider">{label}</span>
          </div>
          <p className="mt-1.5 font-mono text-base font-medium text-gray-900 dark:text-gray-100">{value}</p>
        </div>
      ))}
    </div>
  );
};
