import { teas } from './teas.ts';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escape = (text: string): string => text.replace(/[&<>"]/g, (character) => ESCAPES[character] ?? '');

const matching = (query: string): typeof teas =>
  teas.filter((tea) => `${tea.name} ${tea.kind} ${tea.origin}`.toLowerCase().includes(query.toLowerCase()));

const list = (query: string): string =>
  matching(query)
    .map(
      (tea) => `
        <li>
          <h2>${tea.name}</h2>
          <p>${tea.kind} from ${tea.origin}</p>
        </li>`,
    )
    .join('');

const results = (query: string): string => (list(query) === '' ? `<p>No teas match “${escape(query)}”.</p>` : `<ul>${list(query)}
      </ul>`);

export const page = (query: string): string => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>The tea shelf</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <main>
      <h1>The tea shelf</h1>
      <p>Six teas we always have in. Most are ready in 3 minutes.</p>
      <form role="search">
        <label for="search">Search teas</label>
        <input id="search" name="q" type="search" value="${escape(query)}">
        <button>Search</button>
      </form>
      ${results(query)}
    </main>
  </body>
</html>
`;
