import { ReactNode } from 'react';

export type GlyphKey =
  | 'dragon'
  | 'beast'
  | 'celestial'
  | 'construct'
  | 'elemental'
  | 'fey'
  | 'fiend'
  | 'giant'
  | 'humanoid'
  | 'monstrosity'
  | 'ooze'
  | 'plant'
  | 'undead'
  | 'aberration'
  | 'swarm'
  | 'blob';

// Shared blob-monster body and a pair of kawaii eyes, reused across most creatures.
const BODY =
  'M12 3.2c-4.3 0-7.2 3.1-7.2 7.3v4.2c0 2.2 1.3 4 3 4 .9 0 1.4-.8 2.1-.8s1.2.9 2.1.9 1.4-.9 2.1-.9 1.2.8 2.1.8c1.7 0 3-1.8 3-4v-4.2c0-4.2-2.9-7.3-7.3-7.3Z';

const Eyes = (
  <>
    <circle cx="9.6" cy="11" r="2" fill="#fff" />
    <circle cx="14.4" cy="11" r="2" fill="#fff" />
    <circle cx="10" cy="11.3" r="0.95" fill="currentColor" />
    <circle cx="14.8" cy="11.3" r="0.95" fill="currentColor" />
  </>
);

const GLYPHS: Record<GlyphKey, ReactNode> = {
  dragon: (
    <>
      <path d="M7 4 4.3 0.5 9.3 3.2Z" />
      <path d="M17 4 19.7 0.5 14.7 3.2Z" />
      <path d={BODY} />
      {Eyes}
      <circle cx="10.5" cy="15.2" r="0.6" fill="#fff" />
      <circle cx="13.5" cy="15.2" r="0.6" fill="#fff" />
    </>
  ),
  beast: (
    <>
      <path d="M7 3.8 5 0.3 10 3.2Z" />
      <path d="M17 3.8 19 0.3 14 3.2Z" />
      <path d={BODY} />
      <circle cx="9.6" cy="10" r="1.9" fill="#fff" />
      <circle cx="14.4" cy="10" r="1.9" fill="#fff" />
      <circle cx="10" cy="10.3" r="0.9" fill="currentColor" />
      <circle cx="14.8" cy="10.3" r="0.9" fill="currentColor" />
      <ellipse cx="12" cy="15" rx="2.3" ry="1.7" fill="#fff" />
      <circle cx="12" cy="14.3" r="0.7" fill="currentColor" />
    </>
  ),
  celestial: (
    <>
      <ellipse cx="12" cy="3.4" rx="4" ry="1.3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d={BODY} />
      {Eyes}
      <path d="M10 15.2c.7.8 3.3.8 4 0" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  construct: (
    <>
      <path d="M12 6V2.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="1.8" r="1.1" />
      <rect x="5" y="6" width="14" height="13" rx="2" />
      <circle cx="5" cy="12" r="0.9" />
      <circle cx="19" cy="12" r="0.9" />
      <rect x="8" y="10" width="2.6" height="2.6" rx="0.4" fill="#fff" />
      <rect x="13.4" y="10" width="2.6" height="2.6" rx="0.4" fill="#fff" />
      <path d="M9 15.5h6" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  elemental: (
    <>
      <path d="M12 2.5c2.6 4.2 5 6.2 5 10.2a5 5 0 0 1-10 0c0-2.2 1.2-4.2 2.6-5.6.2 1.4 1.1 2.4 2.4 2.9C13 7.6 12.3 5 12 2.5Z" />
      <circle cx="10.2" cy="13" r="1.6" fill="#fff" />
      <circle cx="13.8" cy="13" r="1.6" fill="#fff" />
      <circle cx="10.5" cy="13.2" r="0.75" fill="currentColor" />
      <circle cx="14.1" cy="13.2" r="0.75" fill="currentColor" />
    </>
  ),
  fey: (
    <>
      <path d="M7.5 13c-4.5-3-6.5-1-5.3 2.4C3 18 6 16.8 7.5 13Z" />
      <path d="M16.5 13c4.5-3 6.5-1 5.3 2.4C21 18 18 16.8 16.5 13Z" />
      <path d="M10.5 8.5 9 5.5M13.5 8.5 15 5.5" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="9" cy="5.2" r="0.8" />
      <circle cx="15" cy="5.2" r="0.8" />
      <circle cx="12" cy="13" r="4.6" />
      <circle cx="10.4" cy="12.4" r="1.4" fill="#fff" />
      <circle cx="13.6" cy="12.4" r="1.4" fill="#fff" />
      <circle cx="10.7" cy="12.6" r="0.65" fill="currentColor" />
      <circle cx="13.9" cy="12.6" r="0.65" fill="currentColor" />
    </>
  ),
  fiend: (
    <>
      <path d="M8 3 6.4 -0.6 10 2.4Z" />
      <path d="M16 3 17.6 -0.6 14 2.4Z" />
      <path d={BODY} />
      {Eyes}
      <path d="M9 16l1.5 1.6 1.5-1.6 1.5 1.6 1.5-1.6" fill="none" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
    </>
  ),
  giant: (
    <>
      <path d={BODY} />
      <circle cx="10.4" cy="11" r="1.6" fill="#fff" />
      <circle cx="13.6" cy="11" r="1.6" fill="#fff" />
      <circle cx="10.7" cy="11.2" r="0.75" fill="currentColor" />
      <circle cx="13.9" cy="11.2" r="0.75" fill="currentColor" />
      <path d="M8.8 8.2h6.4" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M11 16.5h2v2" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  humanoid: (
    <>
      <path d={BODY} />
      <path d="M5.6 9.4c2-2.1 10.8-2.1 12.8 0" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
      {Eyes}
      <path d="M10.5 15.5h3" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  monstrosity: (
    <>
      <path d="M7 4 5.2 0.8 9 3Z" />
      <path d="M12 3.4 12 -0.2 14.4 2.8Z" />
      <path d="M17 4 18.8 0.8 15 3Z" />
      <path d={BODY} />
      <circle cx="12" cy="7.4" r="1.4" fill="#fff" />
      <circle cx="12.2" cy="7.6" r="0.65" fill="currentColor" />
      <circle cx="9.2" cy="11" r="1.7" fill="#fff" />
      <circle cx="14.8" cy="11" r="1.7" fill="#fff" />
      <circle cx="9.5" cy="11.2" r="0.8" fill="currentColor" />
      <circle cx="15.1" cy="11.2" r="0.8" fill="currentColor" />
      <path d="M8.5 15.5l1.4 1.8 1.5-1.8 1.6 1.8 1.5-1.8" fill="none" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
    </>
  ),
  ooze: (
    <>
      <path d="M5.5 10c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5c0 3-.6 5.2-1 7-.3 1.3-1.6 1.3-2 0-.4 1.3-1.7 1.3-2.1 0-.4 1.3-1.7 1.3-2.1 0-.4 1.3-1.7 1.3-2 0C6.1 15.2 5.5 13 5.5 10Z" />
      {Eyes}
      <path d="M10.5 14.5c.6 1 2.4 1 3 0" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  plant: (
    <>
      <path d="M12 4V1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 3.4c-1.4.2-2.6-.7-2.6-2 1.4-.2 2.6.7 2.6 2Z" />
      <path d="M12 3.4c1.4.2 2.6-.7 2.6-2-1.4-.2-2.6.7-2.6 2Z" />
      <path d="M12 6.5c-3.6 0-6 2.4-6 6v2.5c0 2 1.2 3.5 3 3.5.8 0 1.2-.7 2-.7s1.1.8 2 .8 1.2-.8 2-.8 1.1.7 2 .7c1.7 0 2.9-1.5 2.9-3.5V12.5c0-3.6-2.4-6-5.9-6Z" />
      <circle cx="10" cy="12.6" r="1.7" fill="#fff" />
      <circle cx="14" cy="12.6" r="1.7" fill="#fff" />
      <circle cx="10.3" cy="12.8" r="0.8" fill="currentColor" />
      <circle cx="14.3" cy="12.8" r="0.8" fill="currentColor" />
    </>
  ),
  undead: (
    <>
      <path d={BODY} />
      <circle cx="9.3" cy="11" r="2.3" fill="#fff" />
      <circle cx="14.7" cy="11" r="2.3" fill="#fff" />
      <path d="M12 13.2 10.9 15.2h2.2Z" fill="#fff" />
      <path d="M9 17.4h6M11 17.4v1.8M13 17.4v1.8" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
    </>
  ),
  aberration: (
    <>
      <path d={BODY} />
      <circle cx="12" cy="11" r="3.3" fill="#fff" />
      <circle cx="12.4" cy="11.3" r="1.5" fill="currentColor" />
      <path d="M8 18.5c0 1.5-.6 2.5-1.5 3M16 18.5c0 1.5.6 2.5 1.5 3M12 19v3.2" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  swarm: (
    <>
      <g>
        <circle cx="6.5" cy="13" r="3" />
        <path d="M5 10.5 4 9M8 10.5 9 9" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="5.8" cy="12.6" r="0.6" fill="#fff" />
        <circle cx="7.4" cy="12.6" r="0.6" fill="#fff" />
      </g>
      <g>
        <circle cx="17.5" cy="13" r="3" />
        <path d="M16 10.5 15 9M19 10.5 20 9" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="16.8" cy="12.6" r="0.6" fill="#fff" />
        <circle cx="18.4" cy="12.6" r="0.6" fill="#fff" />
      </g>
      <g>
        <circle cx="12" cy="9.5" r="3.2" />
        <path d="M10.4 6.8 9.3 5.2M13.6 6.8 14.7 5.2" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="11.2" cy="9.1" r="0.65" fill="#fff" />
        <circle cx="12.8" cy="9.1" r="0.65" fill="#fff" />
      </g>
    </>
  ),
  blob: (
    <>
      <path d={BODY} />
      {Eyes}
      <path d="M10.8 15.3h2.4l-1.2 1.6Z" fill="#fff" />
    </>
  ),
};

type MonsterTypeIconProps = {
  glyph: GlyphKey;
  className?: string;
};

export const MonsterTypeIcon = ({ glyph, className }: MonsterTypeIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {GLYPHS[glyph]}
  </svg>
);
