// Small inline icon set. Decorative by default (aria-hidden).
const PATHS = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  external: <path d="M14 5h5v5m0-5-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  bolt: <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" fill="currentColor" stroke="none" />,
  googlePlay: (
    <>
      <path d="M5 3.2 14.6 12 5 20.8" fill="#34a853" stroke="none" />
      <path d="M5 3.2 17.6 10.3 14.6 12Z" fill="#4285f4" stroke="none" />
      <path d="M5 20.8 17.6 13.7 14.6 12Z" fill="#ea4335" stroke="none" />
      <path d="M17.6 10.3 21 12.2 17.6 13.7 14.6 12Z" fill="#fbbc04" stroke="none" />
    </>
  )
};

export default function Icon({ name, size = 20, className, title }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title && <title>{title}</title>}
      {PATHS[name]}
    </svg>
  );
}
