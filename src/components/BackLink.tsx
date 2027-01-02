import { FiArrowLeft } from 'react-icons/fi';
import { MouseEventHandler } from 'react';
import Link from 'next/link';

interface Props {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  href: string;
  text: string;
}

export const BackLink = ({ href, text, onClick }: Props) => {
  return (
    <Link
      className="group flex w-fit items-center text-base font-medium text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
      onClick={onClick}
      title={text}
      href={href}
    >
      <FiArrowLeft className="mr-1.5 text-base transition-transform group-hover:-translate-x-0.5" />
      {text}
    </Link>
  );
};
