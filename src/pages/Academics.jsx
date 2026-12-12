import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CardSwap, { Card } from '../components/reactbits/CardSwap.jsx';
import SkyHeader from '../components/SkyHeader.jsx';
import { HugeiconsIcon } from '@hugeicons/react';
import { Search01Icon } from '@hugeicons/core-free-icons';
import { SEMESTERS, TOTAL_SUBJECTS, findSemester } from '../data/academics.js';

const pad = (value) => String(value).padStart(2, '0');

function openSubject(subject) {
  if (!subject?.link) return;
  window.open(subject.link, '_blank', 'noopener,noreferrer');
}

function Highlight({ text, needle }) {
  if (!needle) return text;
  const at = text.toLowerCase().indexOf(needle.toLowerCase());
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="exp-mark">{text.slice(at, at + needle.length)}</mark>
      {text.slice(at + needle.length)}
    </>
  );
}

function FolderGlyph({ count }) {
  return (
    <span className="exp-folder" aria-hidden="true">
      <span className="exp-folder__sheet exp-folder__sheet--one" />
      <span className="exp-folder__sheet exp-folder__sheet--two" />
      <span className="exp-folder__back" />
      <span className="exp-folder__front">
        <span className="exp-folder__count">{pad(count)}</span>
      </span>
    </span>
  );
}

function FileRow({ subject, index, highlight }) {
  const ready = Boolean(subject.link);

  return (
    <button
      type="button"
      className={`exp-file${ready ? '' : ' is-pending'}`}
      onClick={() => openSubject(subject)}
      disabled={!ready}
      aria-label={ready ? `Open the ${subject.name} Drive folder` : `${subject.name} — link pending`}
    >
      <span className="exp-file__index" aria-hidden="true">
        {pad(index + 1)}
      </span>
      <span className="exp-file__body">
        <span className="exp-file__name" title={subject.name}>
          <Highlight text={subject.name} needle={highlight} />
        </span>
        <span className="exp-file__type">{ready ? 'Google Drive' : 'Link pending'}</span>
      </span>
      <span className="exp-file__action" aria-hidden="true">
        {ready ? '↗' : '—'}
      </span>
    </button>
  );
}

export default function Academics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [deckPlaying, setDeckPlaying] = useState(true);
  const [frontIndex, setFrontIndex] = useState(0);
  const searchRef = useRef(null);
  const deckRef = useRef(null);
  const resultsRef = useRef(null);
  const frontCardRef = useRef(0);

  const semesterParam = Number(searchParams.get('sem'));
  const activeId = findSemester(semesterParam) ? semesterParam : null;
  const query = searchParams.get('q') ?? '';

  const active = findSemester(activeId);
  const trimmed = query.trim();
  const deckPosition = active ? Math.min(frontIndex, active.subjects.length - 1) : 0;

  const results = useMemo(() => {
    if (!trimmed) return null;
    const needle = trimmed.toLowerCase();
    return SEMESTERS.flatMap((semester) =>
      semester.subjects
        .filter((subject) =>
          `${subject.name} semester ${semester.id} ${semester.code} ${semester.tone}`
            .toLowerCase()
            .includes(needle)
        )
        .map((subject) => ({ subject, semester }))
    );
  }, [trimmed]);

  const groupedResults = useMemo(() => {
    if (!results?.length) return [];
    return SEMESTERS.map((semester) => ({
      semester,
      items: results.filter((result) => result.semester.id === semester.id),
    })).filter((group) => group.items.length);
  }, [results]);

  const goHome = () => {
    setSearchParams({});
  };

  const selectSemester = (id) => {
    setSearchParams({ sem: String(id) });
  };

  const setQuery = (value, options) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, options);
  };

  const moveResultFocus = (mode) => {
    const rows = [...(resultsRef.current?.querySelectorAll('.exp-file:not(:disabled)') ?? [])];
    if (!rows.length) return;
    const current = rows.indexOf(document.activeElement);
    let next = 0;
    if (mode === 'next') next = current < 0 ? 0 : Math.min(rows.length - 1, current + 1);
    else if (mode === 'prev') next = current < 0 ? rows.length - 1 : Math.max(0, current - 1);
    else if (mode === 'last') next = rows.length - 1;
    rows[next]?.focus();
  };

  const onResultsKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveResultFocus('next');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveResultFocus('prev');
    } else if (event.key === 'Home') {
      event.preventDefault();
      moveResultFocus('first');
    } else if (event.key === 'End') {
      event.preventDefault();
      moveResultFocus('last');
    }
  };

  useEffect(() => {
    frontCardRef.current = 0;
    setFrontIndex(0);
    setDeckPlaying(true);
  }, [activeId]);

  useEffect(() => {
    const previous = document.title;
    document.title = 'Academic Resources — SHAIDS | DMCE';
    return () => {
      document.title = previous;
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeId]);

  useEffect(() => {
    const isTyping = (target) =>
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

    const clearQuery = () => {
      const next = new URLSearchParams(searchParams);
      next.delete('q');
      setSearchParams(next);
    };

    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (event.key === '/' && !isTyping(event.target)) {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (event.key !== 'Escape') return;
      if (trimmed) {
        clearQuery();
      } else if (activeId !== null) {
        setSearchParams({});
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId, searchParams, setSearchParams, trimmed]);

  return (
    <div className="night directory viewer resources">
      <SkyHeader academics />
      <main id="main" tabIndex={-1}>
        <div className="resource-tools">
          <button className="exp-btn" onClick={goHome}>All semesters</button>
        <label className="exp-search">
          <span className="exp-search__icon" aria-hidden="true">
            <HugeiconsIcon icon={Search01Icon} size={20} />
          </span>
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value, { replace: true })}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                moveResultFocus('first');
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                moveResultFocus('last');
              }
            }}
            placeholder="Search subjects or semesters"
            aria-label="Search academic resources"
            autoComplete="off"
            spellCheck="false"
          />
          {!query && (
            <span className="exp-search__hint" aria-hidden="true">
              /
            </span>
          )}
          {query && (
            <button
              type="button"
              className="exp-search__clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </label>
        </div>
        {trimmed ? (
          <section className="exp-view" aria-labelledby="academics-title">
            <header className="exp-view__head">
              <div>
                <p className="exp-view__eyebrow">Search index · All semesters</p>
                <h1 className="exp-view__title" id="academics-title">
                  Results for “{trimmed}”
                </h1>
                <p className="exp-view__sub">
                  {results?.length
                    ? `${results.length} matching subject folder${results.length === 1 ? '' : 's'} across ${groupedResults.length} semester${groupedResults.length === 1 ? '' : 's'}. Use ↑ ↓ then Enter to open one.`
                    : 'No subject matched that search. Try “machine learning”, “physics” or a semester number.'}
                </p>
              </div>
              <button type="button" className="exp-btn" onClick={() => setQuery('')}>
                Clear search
              </button>
            </header>

            {groupedResults.length ? (
              <div
                className="exp-result-groups"
                ref={resultsRef}
                onKeyDown={onResultsKeyDown}
              >
                {groupedResults.map(({ semester, items }) => (
                  <div className={`exp-result-group exp-tone-${semester.tone}`} key={semester.id}>
                    <div className="exp-result-group__head">
                      <span className="exp-result-group__dot" aria-hidden="true" />
                      <span>{semester.label}</span>
                      <span className="exp-result-group__count">
                        {items.length} result{items.length === 1 ? '' : 's'}
                      </span>
                      <button
                        type="button"
                        className="exp-result-group__open"
                        onClick={() => selectSemester(semester.id)}
                      >
                        Open folder ↗
                      </button>
                    </div>
                    <div className="exp-files">
                      <div className="exp-files__head" aria-hidden="true">
                        <span>Name / Type</span>
                        <span />
                      </div>
                      {items.map(({ subject }) => (
                        <FileRow
                          key={`${semester.id}-${subject.name}`}
                          subject={subject}
                          index={semester.subjects.indexOf(subject)}
                          highlight={trimmed}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="exp-empty">
                <span className="exp-empty__glyph" aria-hidden="true">
                  ⌕
                </span>
                <h2>Nothing in this directory</h2>
                <p>Search across all 8 semesters, or choose another semester.</p>
                <button type="button" className="exp-btn exp-btn--solid" onClick={goHome}>
                  Browse all folders
                </button>
              </div>
            )}
          </section>
        ) : active ? (
          <section className="exp-view" aria-labelledby="academics-title">
            <header className="exp-view__head">
              <div>
                <p className="exp-view__eyebrow">
                  {active.code} · Academic directory
                </p>
                <h1 className="exp-view__title" id="academics-title">
                  {active.label}
                </h1>
                <p className="exp-view__sub">
                  {active.subjects.length} subject folders, mounted on Google Drive. Flip
                  through the deck — or pick a row — to start studying.
                </p>
              </div>
              <button type="button" className="exp-btn" onClick={goHome}>
                ← All folders
              </button>
            </header>

            <div className="exp-view__grid">
              <div className={`exp-preview exp-tone-${active.tone}`}>
                <div className="exp-preview__top">
                  <span className="exp-preview__label">Subject deck</span>
                  <span className="exp-deck__controls">
                    <span className="exp-deck__count">
                      {pad(deckPosition + 1)} / {pad(active.subjects.length)}
                    </span>
                    <button
                      type="button"
                      className="exp-deck__btn"
                      onClick={() => deckRef.current?.prev()}
                      aria-label="Previous subject card"
                      title="Previous card"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="exp-deck__btn"
                      onClick={() => deckRef.current?.next()}
                      aria-label="Next subject card"
                      title="Next card"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      className="exp-deck__btn exp-deck__btn--text"
                      onClick={() => setDeckPlaying((value) => !value)}
                      aria-pressed={!deckPlaying}
                      aria-label={
                        deckPlaying ? 'Pause card autoplay' : 'Resume card autoplay'
                      }
                      title={deckPlaying ? 'Pause autoplay' : 'Resume autoplay'}
                    >
                      {deckPlaying ? 'Pause' : 'Play'}
                    </button>
                  </span>
                </div>
                <div
                  className="exp-preview__stage"
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter') return;
                    event.preventDefault();
                    openSubject(active.subjects[frontCardRef.current]);
                  }}
                >
                  <CardSwap
                    key={active.id}
                    ref={deckRef}
                    width={280}
                    height={300}
                    cardDistance={44}
                    verticalDistance={54}
                    depth={80}
                    skewAmount={4}
                    visibleCards={3}
                    delay={5200}
                    autoplay={deckPlaying}
                    pauseOnHover
                    draggable
                    dim={0.32}
                    cardRadius={14}
                    theme="dark"
                    className="exp-deck"
                    onCardClick={(index) => {
                      if (index === frontCardRef.current) {
                        openSubject(active.subjects[index]);
                      }
                    }}
                    onChange={(index) => {
                      frontCardRef.current = index;
                      setFrontIndex(index);
                    }}
                  >
                    {active.subjects.map((subject, index) => (
                      <Card
                        key={subject.name}
                        className={`exp-card${subject.link ? '' : ' is-pending'}`}
                      >
                        <span className="exp-card__top">
                          <span className="exp-card__index">{pad(index + 1)}</span>
                          <span className="exp-card__code">{active.code}</span>
                        </span>
                        <span className="exp-card__media">
                          {subject.image ? (
                            <img
                              src={subject.image}
                              alt=""
                              draggable={false}
                              onError={(event) => {
                                event.currentTarget.style.display = 'none';
                              }}
                            />
                          ) : null}
                        </span>
                        <span className="exp-card__name">{subject.name}</span>
                        <span className="exp-card__foot">
                          <span
                            className={`exp-card__type${subject.link ? '' : ' is-pending'}`}
                          >
                            {subject.link ? 'Google Drive' : 'Link pending'}
                          </span>
                          <span className="exp-card__cta" aria-hidden="true">
                            {subject.link ? '↗' : '—'}
                          </span>
                        </span>
                      </Card>
                    ))}
                  </CardSwap>
                </div>
                <p className="exp-preview__hint">
                  Click front · drag or ← → to browse
                </p>
              </div>

              <div className={`exp-files exp-tone-${active.tone}`}>
                <div className="exp-files__head" aria-hidden="true">
                  <span>Name / Type</span>
                  <span />
                </div>
                {active.subjects.map((subject, index) => (
                  <FileRow
                    key={`${active.id}-${subject.name}`}
                    subject={subject}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <p className="exp-sr-note">
              Every subject opens an external Google Drive folder maintained by SHAIDS. Use
              the tab key to reach each row, click the front card in the deck, or focus the
              deck and press Enter.
            </p>
          </section>
        ) : (
          <section className="exp-view exp-overview" aria-labelledby="academics-title">
            <header className="exp-hero">
              <p className="exp-hero__eyebrow">
                Academic Portal · Students Hive of AI &amp; DS
              </p>
              <h1 className="exp-hero__title" id="academics-title">
                Academic <em>resources</em>
              </h1>
              <p className="exp-hero__lede">
                Find notes and question papers across {TOTAL_SUBJECTS} subject folders.
              </p>
            </header>

            <div className="exp-folders">
              {SEMESTERS.map((semester) => (
                <button
                  key={semester.id}
                  type="button"
                  className={`exp-folder-tile exp-tone-${semester.tone}`}
                  onClick={() => selectSemester(semester.id)}
                  aria-label={`Open ${semester.label}, ${semester.subjects.length} subject folders`}
                >
                  <FolderGlyph count={semester.subjects.length} />
                  <span className="exp-folder-tile__meta">
                    <span className="exp-folder-tile__name">{semester.label}</span>
                    <span className="exp-folder-tile__sub">
                      {semester.subjects.length} subjects
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <p className="exp-tip">
              <span aria-hidden="true">⌘</span> Press <kbd>/</kbd> or <kbd>Ctrl</kbd> +{' '}
              <kbd>K</kbd> to search every subject, or click a folder to open it.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
