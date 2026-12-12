import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, BookOpen01Icon, ArrowLeft02Icon } from '@hugeicons/core-free-icons';
import { SOCIETY_LINKS } from '../data/siteLinks.js';

export default function SkyHeader({ home = false, academics = false }) {
  return (
    <header className="sky-header">
      <Link to="/" className="sky-brand" aria-label="SHAIDS team home">
        <img src="/shaids-logo.png" width="44" height="44" alt="" />
        <span>SHAIDS <small>DMCE</small></span>
      </Link>
      <nav aria-label="Main">
        {home ? (
          <a href={SOCIETY_LINKS.website} target="_blank" rel="noopener noreferrer">
            SHAIDS website <HugeiconsIcon icon={ArrowUpRight01Icon} size={17} />
          </a>
        ) : (
          <Link to="/"><HugeiconsIcon icon={ArrowLeft02Icon} size={18} /> All teams</Link>
        )}
        {!academics && <Link className="sky-academics" to="/academics">
          <HugeiconsIcon icon={BookOpen01Icon} size={18} /> Academics
        </Link>}
      </nav>
    </header>
  );
}
