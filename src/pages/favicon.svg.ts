import { wordmark } from '../lib/wordmark';

/** The collapsed "AB", drawn from the same outlines as the logo: black, or
 *  off-white when the system is in dark mode. */
export function GET() {
  const { first, last, clip, shut } = wordmark;
  const size = 1240;
  const x = (9 + shut + 599) / 2 - size / 2; // ink runs from the A's foot to the B's bowl
  const y = -716 / 2 - size / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${size} ${size}"><style>path{fill:#000}@media(prefers-color-scheme:dark){path{fill:#fff7ea}}</style><clipPath id="c"><path d="${clip}"/></clipPath><path d="${first.capital}"/><g clip-path="url(#c)"><path transform="translate(${shut})" d="${last.capital}"/></g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
