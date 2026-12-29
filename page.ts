import { total } from './bill.ts';

const MOST_EYES = 8;
const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escape = (text: string): string => text.replace(/[&<>"]/g, (character) => ESCAPES[character] ?? '');

const euros = (amount: number): string => `€${amount.toFixed(2).replace('.00', '')}`;

const eyes = (_: unknown, seat: number): string =>
  `<svg viewBox="0 0 68 36" style="--seat: ${seat}"><rect width="32" height="48" rx="12"/><rect x="36" width="32" height="48" rx="12"/><circle cx="21" cy="22" r="7"/><circle cx="57" cy="22" r="7"/></svg>`;

const everyone = (count: number): string => Array.from({ length: count }, eyes).join('');

const split = (people: number): string => `<section>
        <strong>${euros(total / people)} each</strong>
        <div aria-hidden="true">${everyone(Math.min(people, MOST_EYES))}</div>
      </section>`;

const peopleIn = (typed: string): number => (/^[1-9]\d*$/.test(typed) ? Number(typed) : 0);

export const page = (typed: string): string => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>The bill</title>
    <link rel="preload" href="/display.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/text.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <main>
      <header>
        <h1>The bill</h1>
        <strong>€${total}</strong>
      </header>
      <form>
        <label for="people">How many people?</label>
        <input id="people" name="people" inputmode="numeric" autocomplete="off" value="${escape(typed)}">
        <button>Split the bill</button>
        ${typed !== '' && peopleIn(typed) === 0 ? '<p role="alert">Enter 1 or more people</p>' : ''}
      </form>
      ${peopleIn(typed) > 0 ? split(peopleIn(typed)) : ''}
    </main>
  </body>
</html>
`;
