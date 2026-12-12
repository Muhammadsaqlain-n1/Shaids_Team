import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { GridViewIcon, Menu01Icon, Search01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import SkyHeader from './SkyHeader.jsx';
import { TEAM_2025 } from '../data/team2025.js';
import { TEAM_2026 } from '../data/team2026.js';

const CONFIG = {
  current: { members: TEAM_2026, year: '2026–27', title: 'Current team', recordEyebrow: 'SHAIDS · 2026–27' },
  archive: { members: TEAM_2025, year: '2025–26', title: 'Team archive', recordEyebrow: 'SHAIDS · 2025–26' },
};

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function MemberPhoto({ member, className = '' }) {
  const [failed, setFailed] = useState(false);
  const missing = failed || !member.image || member.imageMissing;

  if (missing) {
    return (
      <span className={`member__placeholder ${className}`} aria-hidden="true">
        <span className="member__initials">{initials(member.name)}</span>
      </span>
    );
  }

  return (
    <img
      className={className}
      src={member.image}
      onError={() => setFailed(true)}
      alt={`${member.name}, ${member.role}`}
      loading="lazy"
      draggable={false}
    />
  );
}

function MemberRecord({
  member,
  index,
  total,
  variant,
  config,
  onClose,
  onPrev,
  onNext,
}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const socials = member.socials ?? {};

  return (
    <dialog
      ref={dialogRef}
      className={`record record--${variant}`}
      aria-labelledby="record-name"
      onCancel={onClose}
      onMouseDown={onClose}
    >
      <div
        className="record__card"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="record__close" type="button" onClick={onClose} aria-label="Close record">
          ×
        </button>

        <div className="record__photo">
          <MemberPhoto key={member.id} member={member} />
        </div>

        <div className="record__meta">
          <p className="record__eyebrow">{config.recordEyebrow}</p>
          <h2 className="record__name" id="record-name">
            {member.name}
          </h2>
          <p className="record__role">{member.role}</p>
          <span className="record__rule" aria-hidden="true" />

          <div className="record__socials">
            {Object.entries({ linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram' })
              .filter(([network]) => socials[network])
              .map(([network, label]) => (
                <a
                  key={network}
                  className={`record__social record__social--${network}`}
                  href={socials[network]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label} ↗
                </a>
              ))}
          </div>

          <div className="record__actions">
            <button className="record__back" type="button" onClick={onClose}>
              <span aria-hidden="true">←</span> Back to team
            </button>

            <div className="record__nav" role="group" aria-label="Browse member records">
              <button className="record__step" type="button" onClick={onPrev} aria-label="Previous member">
                ‹
              </button>
              <span className="record__counter">
                {pad(index + 1)} / {pad(total)}
              </span>
              <button className="record__step" type="button" onClick={onNext} aria-label="Next member">
                ›
              </button>
            </div>
          </div>
          <p className="record__hint">Use ← → to browse the roster</p>
        </div>
      </div>
    </dialog>
  );
}

export default function YearViewer({ variant = 'archive' }) {
  const config = CONFIG[variant];
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const members = needle
    ? config.members.filter((member) =>
        [member.name, member.role].some((value) => value.toLowerCase().includes(needle))
      )
    : config.members;
  const searchRef = useRef(null);
  const [listView, setListView] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selected = members[selectedIndex];
  const close = useCallback(() => setSelectedIndex(null), []);
  const previous = useCallback(() => {
    setSelectedIndex((index) => (index + members.length - 1) % members.length);
  }, [members.length]);
  const next = useCallback(() => {
    setSelectedIndex((index) => (index + 1) % members.length);
  }, [members.length]);

  useEffect(() => {
    const original = document.title;
    document.title = config.title + ' ' + config.year + ' — SHAIDS';
    const onKey = (event) => {
      if (selectedIndex !== null || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === '/' && event.target !== searchRef.current) {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape') setQuery('');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.title = original;
      window.removeEventListener('keydown', onKey);
    };
  }, [config, selectedIndex]);

  return (
    <div className="night directory">
      <SkyHeader />
      <main id="main" tabIndex={-1}>
        <div className="directory-title">
          <h1>{config.title} <em>{config.year}</em></h1>
          <nav aria-label="Switch academic year" className="sky-segments">
            {Object.entries(CONFIG).map(([key, item]) => (
              <Link key={key} to={'/team/' + item.year.replace('–', '-')}
                aria-current={variant === key ? 'page' : undefined}>
                {item.year}
              </Link>
            ))}
          </nav>
        </div>
        <div className="directory-tools">
          <label className="sky-search">
            <HugeiconsIcon icon={Search01Icon} size={20} />
            <input ref={searchRef} type="search" placeholder="Search by name or role"
              aria-label="Search by name or role" value={query}
              onChange={(event) => setQuery(event.target.value)} />
            {!query && <kbd aria-hidden="true">/</kbd>}
          </label>
          <span role="status">
            {members.length} {members.length === 1 ? 'member' : 'members'}
          </span>
          <div className="sky-segments">
            <button aria-label="Grid view" aria-pressed={!listView} onClick={() => setListView(false)}>
              <HugeiconsIcon icon={GridViewIcon} size={19} />
            </button>
            <button aria-label="List view" aria-pressed={listView} onClick={() => setListView(true)}>
              <HugeiconsIcon icon={Menu01Icon} size={19} />
            </button>
          </div>
        </div>
        <ul className={listView ? 'people as-list' : 'people'}>
          {members.map((member, index) => (
            <li key={member.id}>
              <button className="person" onClick={() => setSelectedIndex(index)}
                aria-label={`Open record for ${member.name}, ${member.role}`}>
                <span className="person-photo"><MemberPhoto member={member} /></span>
                <span className="person-label">
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </span>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={20} />
              </button>
            </li>
          ))}
        </ul>
        {!members.length && (
          <div className="roster-empty">
            No matching members.
            <button type="button" onClick={() => {
              setQuery('');
              searchRef.current.focus();
            }}>Clear search</button>
          </div>
        )}
      </main>
      {selected && (
        <MemberRecord member={selected} index={selectedIndex} total={members.length}
          variant={variant} config={config} onClose={close} onPrev={previous} onNext={next} />
      )}
    </div>
  );
}
