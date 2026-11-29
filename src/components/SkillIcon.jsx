/**
 * Clean, crisp inline SVG logos and domain marks for all 22 skills & technologies.
 */
export default function SkillIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: 'skill-svg-icon',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'html5':
      return (
        <svg {...common}>
          <path
            d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M16 7.5H8.5l.35 4h6.8l-.45 4.6L12 17l-3.2-.9-.2-2.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg {...common}>
          <path
            d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 7.5h7.6l-.35 4H9.2m6.25 0-.4 4.6L12 17l-3.05-.9-.2-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...common}>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M10.5 11v5.2a1.8 1.8 0 0 1-3.3.95M16.8 12.1c-.4-.65-1.1-.95-1.85-.85-.9.1-1.45.75-1.35 1.5.1.7.85 1 1.75 1.3.95.32 1.65.78 1.55 1.7-.1.95-.95 1.55-2.05 1.5-.9-.04-1.6-.45-2-1.15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'reactrouter':
      return (
        <svg {...common}>
          <circle cx="6.5" cy="16.5" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="17.5" cy="7.5" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="17.5" cy="16.5" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M8.7 16.5h6.6M8.3 15c2.2-2.8 3.5-7.5 7-7.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...common}>
          <path
            d="M12 2.8 19.8 7.3v9.4L12 21.2 4.2 16.7V7.3L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.5l5 5.3V9.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'express':
      return (
        <svg {...common}>
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7 9.5h4.2M7 12h3.4M7 14.5h4.2M7 9.5v5M13.5 9.8l3.8 4.7M17.3 9.8l-3.8 4.7"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg {...common}>
          <path
            d="M12 2.8c3.4 3.4 5.2 6.6 5.2 10.1 0 3.7-2.3 6.2-5.2 7.5-2.9-1.3-5.2-3.8-5.2-7.5 0-3.5 1.8-6.7 5.2-10.1Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path d="M12 9v12.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'mongoose':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5 6.5V12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.5M5 12v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V12"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );

    case 'python':
      return (
        <svg {...common}>
          <path
            d="M11.8 3.5c-3.2 0-3.8 1.4-3.8 3.2V9h4.2v1H6.8C4.8 10 3.5 11.3 3.5 13.8c0 2.4 1.2 3.7 3.1 3.7H8v-2.3c0-1.6 1.3-2.9 2.9-2.9h4.2c1.4 0 2.4-1 2.4-2.4V6.7c0-1.9-1.5-3.2-5.7-3.2Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 20.5c3.2 0 3.8-1.4 3.8-3.2V15h-4.2v-1h5.4c2 0 3.3-1.3 3.3-3.8 0-2.4-1.2-3.7-3.1-3.7H16v2.3c0 1.6-1.3 2.9-2.9 2.9H8.9c-1.4 0-2.4 1-2.4 2.4v3.2c0 1.9 1.5 3.2 5.7 3.2Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'git':
      return (
        <svg {...common}>
          <path
            d="m10.6 3.6-7 7a2 2 0 0 0 0 2.8l7 7a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8l-7-7a2 2 0 0 0-2.8 0Z"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path d="M9.5 6.5 15 12m-3-2.8v6.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="9" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="15.2" cy="12.2" r="1.4" fill="currentColor" />
        </svg>
      );

    case 'github':
      return (
        <svg {...common}>
          <path
            d="M9.5 19.5c-3.8 1.1-3.8-1.9-5.3-2.4m10.6 4.1v-3.1c0-.9.1-1.3-.5-1.9 2.5-.3 5.1-1.2 5.1-5.6 0-1.2-.4-2.3-1.2-3.1.1-.3.5-1.6-.1-3.1 0 0-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6.9 4.1 5.9 4.4 5.9 4.4c-.6 1.5-.2 2.8-.1 3.1-.8.8-1.2 1.9-1.2 3.1 0 4.4 2.6 5.3 5.1 5.6-.5.5-.6 1.1-.5 1.9v3.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'postman':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="m8.5 15.5 7-7m0 0h-4.2m4.2 0v4.2"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...common}>
          <path
            d="M16.8 3.5 8.2 11.7 4.6 8.9 3.2 9.7v4.6l1.4.8 3.6-2.8 8.6 8.2 3.8-1.8V5.3l-3.8-1.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.8 6.8v10.4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'genai':
      return (
        <svg {...common}>
          <path
            d="M12 3.2 14.1 9.9 20.8 12l-6.7 2.1L12 20.8 9.9 14.1 3.2 12l6.7-2.1L12 3.2Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path d="M18.5 4.5v3M17 6h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'rag':
      return (
        <svg {...common}>
          <rect x="3.5" y="4" width="7.5" height="6.5" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
          <rect x="3.5" y="13.5" width="7.5" height="6.5" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.5" cy="12" r="3" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M11 7.3h2.2l1.8 2.6M11 16.7h2.2l1.8-2.6"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'prompt':
      return (
        <svg {...common}>
          <rect x="3.2" y="4.5" width="17.6" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'aitools':
      return (
        <svg {...common}>
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'uiux':
      return (
        <svg {...common}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.4" stroke="currentColor" strokeWidth="1.65" />
          <path d="M3.5 9h17M9.5 9v11" stroke="currentColor" strokeWidth="1.55" />
        </svg>
      );

    case 'visual':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="5.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="10.5" y="10.5" width="9" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'ux':
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="8.5" r="3.2" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M5.5 19.2c1.2-3 3.6-4.7 6.5-4.7s5.3 1.7 6.5 4.7"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
