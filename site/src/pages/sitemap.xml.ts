import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { crystalPath } from '../data/crystal-path';
import gamePreview from '../data/game-preview.json';

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://myathemagick.com')).toString().replace(/\/$/, '');
  const atlasEntries = await getCollection('atlas');

  const staticPaths = [
    '/',
    '/system',
    '/system/atlas',
    ...crystalPath.map((c) => `/system/${c.id}`),
    ...atlasEntries.map((entry) => `/system/atlas/${entry.id}`),
    '/tools',
    '/levogyre-os',
    '/levogyre-os/desktop',
    '/levogyre-os/vr',
    '/levogyre-os/traditions',
    '/levogyre-os/commands',
    '/writing',
    '/watch',
    '/music',
    '/games',
    '/games/underbloom',
    '/games/ascension-wars',
    '/game',
    ...gamePreview.sections.map((s) => `/game/${s.id}`),
    '/about',
    '/studio/',
    '/studio/privacy/',
  ];

  const uniquePaths = [...new Set(staticPaths)];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...uniquePaths.map((p) => `  <url><loc>${base}${p}</loc></url>`),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
