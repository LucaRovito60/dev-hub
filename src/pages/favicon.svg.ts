import type { APIRoute } from 'astro';
import { site } from '../site.config';

/**
 * Favicon generated at build time from the profile initials,
 * so a fork gets its own icon without touching any image file.
 */
export const GET: APIRoute = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="1" x2="1" y2="0">
      <stop offset=".1" stop-color="#94cff9"/>
      <stop offset=".5" stop-color="#beb5f8"/>
      <stop offset=".85" stop-color="#dea4ee"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="#11131b"/>
  <text x="32" y="33" text-anchor="middle" dominant-baseline="central"
    font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="34" font-weight="900" letter-spacing="-2"
    fill="url(#g)">${site.profile.initials}</text>
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
