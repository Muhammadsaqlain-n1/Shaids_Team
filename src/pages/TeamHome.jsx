import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowUpRight01Icon, GithubIcon, InstagramIcon, Linkedin01Icon,
} from '@hugeicons/core-free-icons';
import SkyHeader from '../components/SkyHeader.jsx';
import { TEAM_2025 } from '../data/team2025.js';
import { TEAM_2026 } from '../data/team2026.js';
import { SOCIETY_LINKS } from '../data/siteLinks.js';

const years = [
  { id: '2026-27', label: 'Current team', members: TEAM_2026, photos: [1, 4, 3] },
  { id: '2025-26', label: 'Team archive', members: TEAM_2025, photos: [2, 3, 1] },
];

function TeamFolder({ year }) {
  return (
    <Link to={`/team/${year.id}`} className="sky-folder">
      <span className="folder-back" aria-hidden="true" />
      <span className="prints" aria-hidden="true">
        {year.photos.map((index) => (
          <span key={year.members[index].id}>
            <img src={year.members[index].image} alt="" draggable="false" />
          </span>
        ))}
      </span>
      <span className="pocket">
        <span>
          <span className="folder-caption">{year.label}</span>
          <strong>{year.id.replace('-', '–')}</strong>
          <span className="folder-size">{year.members.length} members</span>
        </span>
        <span className="folder-arrow"><HugeiconsIcon icon={ArrowUpRight01Icon} size={24} /></span>
      </span>
    </Link>
  );
}

export default function TeamHome() {
  return (
    <div className="night sky-home">
      <SkyHeader home />
      <main id="main" tabIndex={-1}>
        <p className="sky-kicker">Students Hive of AI &amp; DS</p>
        <h1>Meet the <em>Team</em></h1>
        <p className="sky-intro">Choose an academic year to meet the people behind SHAIDS.</p>
        <nav className="sky-folders" aria-label="Choose an academic year">
          {years.map((year) => <TeamFolder key={year.id} year={year} />)}
        </nav>
      </main>
      <footer className="sky-footer">
        <span>Datta Meghe College of Engineering</span>
        <nav aria-label="Society profiles">
          {Object.entries({ Instagram: InstagramIcon, LinkedIn: Linkedin01Icon, GitHub: GithubIcon })
            .map(([name, icon]) => (
              <a key={name} href={SOCIETY_LINKS[name.toLowerCase()]} aria-label={name}
                target="_blank" rel="noopener noreferrer">
                <HugeiconsIcon icon={icon} size={20} />
              </a>
            ))}
        </nav>
      </footer>
    </div>
  );
}
