import { BackLink } from './BackLink';
import { goBack } from '@/lib/go-back';

// Goes to the previous page on the site, or home when there isn't one.
export const GoBackLink = () => <BackLink href="/" text="Go back" onClick={goBack} />;
