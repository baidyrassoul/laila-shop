export default function Icon({ name, size = 20, className = '' }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    close: <><path d="M5 5l14 14" /><path d="M19 5L5 19" /></>,
    menu: <><path d="M3 7h18" /><path d="M3 12h18" /><path d="M3 17h18" /></>,
    arrow: <><path d="M4 12h16" /><path d="M14 6l6 6-6 6" /></>,
    back: <><path d="M20 12H4" /><path d="M10 6l-6 6 6 6" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <><path d="M5 12h14" /></>,
    check: <path d="M4 12l5 5L20 6" />,
    chevron: <path d="M6 9l6 6 6-6" />,
    heart: <path d="M12 20s-7-4.6-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.4-9 9-9 9Z" />,
    truck: <><path d="M3 7h11v10H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
    return: <><path d="M4 9a8 8 0 1 1 0 6" /><path d="M4 4v5h5" /></>,
    star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></>,
    whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.4 7.5L3 21l1.8-5.1A8.5 8.5 0 1 1 20.5 11.7Z" /><path d="M8.8 8.9c.2-.5.5-.5.8-.5h.5c.2 0 .3.1.5.5l.6 1.4c.1.2 0 .4-.1.5l-.4.5c-.1.2-.1.3 0 .5.4.7 1 1.3 1.8 1.8.2.1.3.1.5 0l.5-.4c.2-.1.3-.2.5-.1l1.4.6c.4.2.5.3.5.5v.5c0 .3 0 .6-.5.8-.5.2-1.1.3-1.8.1-1.4-.4-2.8-1.2-3.9-2.4-1-1-1.7-2.2-1.9-3.3-.1-.7 0-1.3.2-1.8Z" /></>,
    pin: <><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  }

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || null}
    </svg>
  )
}
