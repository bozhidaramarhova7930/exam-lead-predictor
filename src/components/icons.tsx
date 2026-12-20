import type { Language } from '../i18n/messages';

export function FunnelIcon() {
  return (
    <svg className="logo__icon" viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="6" fill="#b7bdc9" />
      <path d="M6 7h24v4l-9 10v8l-6 3V21L6 11z" fill="#465769" />
    </svg>
  );
}

export function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v1H3z" />
      <path d="M2 10.5h20L20.6 18a2 2 0 0 1-2 1.600H5.400a2 2 0 0 1-2-1.600z" />
    </svg>
  );
}

export function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7.500" r="4" />
      <path d="M4 18.500c0-3 3-5 5-5 1 .6 2 .9 3 .9s2-.3 3-.9c2 0 5 2 5 5V20H4z" />
    </svg>
  );
}

export function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M7 3h10v2h4v3a5 5 0 0 1-4.600 5A5.500 5.500 0 0 1 13.300 15v2.500H16V20H8v-2.500h2.700V15a5.500 5.500 0 0 1-3.100-2A5 5 0 0 1 3 8V5h4zM5 7v1c0 1.300.8 2.400 2 2.800V7zm14 0h-2v3.800c1.200-.4 2-1.500 2-2.800z"
      />
    </svg>
  );
}

/** Flags made of three equal horizontal stripes, from top to bottom. */
const THREE_STRIPES: Record<Exclude<Language, 'en'>, string[]> = {
  bg: ['#fff', '#00966e', '#d62612'],
  de: ['#000', '#dd0000', '#ffce00'],
};

/** Drawn as SVG because Windows does not show flag emoji. */
export function Flag({ language }: { language: Language }) {
  return (
    <svg className="flag" viewBox="0 0 20 12" aria-hidden="true">
      {language === 'en' ? (
        <>
          <rect width="20" height="12" fill="#fff" />
          {[0, 2, 4, 6].map((stripe) => (
            <rect key={stripe} y={(stripe * 12) / 7} width="20" height={12 / 7} fill="#c8313e" />
          ))}
          <rect width="9" height={(12 / 7) * 4} fill="#3c4a86" />
        </>
      ) : (
        THREE_STRIPES[language].map((color, index) => (
          <rect key={color} y={index * 4} width="20" height="4" fill={color} />
        ))
      )}
    </svg>
  );
}
