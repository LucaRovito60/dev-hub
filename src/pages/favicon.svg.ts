import type { APIRoute } from 'astro';
import { site } from '../site.config';

/**
 * Favicon generated at build time from the profile initials,
 * so a fork gets its own icon without touching any image file.
 */
export const GET: APIRoute = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#34d399"/>
      <stop offset="1" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <circle cx="32" cy="32" r="32" fill="url(#g)"/>
  <text x="32" y="33" text-anchor="middle" dominant-baseline="central"
    font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="26" font-weight="700"
    fill="#0a0a0a">${site.profile.initials}</text>
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
