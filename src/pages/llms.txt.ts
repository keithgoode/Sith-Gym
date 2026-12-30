import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const code = (await getCollection('code')).sort((a, b) => a.data.order - b.data.order);
  const archetypes = await getCollection('archetypes');
  const trials = await getCollection('trials');
  const apocryphon = (await getCollection('apocryphon'))
    .filter((e) => !e.data.draft)
    .sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime());

  const lines = [
    '# Sith Gym',
    '',
    '> Physical discipline and self-mastery philosophy founded by Keith Goode. Strength is built through focus, repetition, and resistance. Its purpose is control over oneself.',
    '',
    '## Primary Sections',
    '- [Home](https://sithgym.com/)',
    '- [The Code](https://sithgym.com/code/): Seven principles with individual explanations and videos',
    '- [The Forge](https://sithgym.com/forge/): Archetype assessment and personalized results (Arcana of Mastery)',
    '- [The Trials](https://sithgym.com/trials/): Time-bound self-discipline challenges',
    '- [The Apocryphon](https://sithgym.com/apocryphon/): Searchable editorial and video library',
    '- [About](https://sithgym.com/about/): Keith Goode\'s story and the origins of the philosophy',
    '',
    '## The Code',
    ...code.map((c) => `- [0${c.data.order} ${c.data.title} — ${c.data.codeLine}](https://sithgym.com/code/${c.id}/): ${c.data.summary}`),
    '',
    '## The Forge — Arcana of Mastery',
    ...archetypes.map((a) => `- ${a.data.numeral} / ${a.data.name}: ${a.data.motto}`),
    '',
    '## The Trials',
    ...trials.map((t) => `- ${t.data.code} ${t.data.title} (${t.data.duration}, ${t.data.difficulty}): ${t.data.summary}`),
    '',
    '## The Apocryphon',
    ...apocryphon.map((e) => `- [${e.data.title}](https://sithgym.com/apocryphon/${e.id}/) (${e.data.format}): ${e.data.summary}`),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
