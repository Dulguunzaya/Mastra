import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

// Wikipedia search API — no auth required
const WIKI_API = 'https://en.wikipedia.org/w/api.php';

export const webSearchTool = createTool({
  id: 'web-search',
  description:
    'Search Wikipedia for articles related to a query. Returns top results with titles, snippets, and page IDs.',
  inputSchema: z.object({
    query: z.string().describe('The search query'),
    limit: z.number().int().min(1).max(10).default(5).describe('Max number of results to return'),
  }),
  outputSchema: z.object({
    results: z.array(
      z.object({
        title: z.string(),
        snippet: z.string(),
        pageId: z.number(),
        wordCount: z.number(),
      }),
    ),
    totalHits: z.number(),
  }),
  execute: async ({ query, limit }) => {
    const url = new URL(WIKI_API);
    url.searchParams.set('action', 'query');
    url.searchParams.set('list', 'search');
    url.searchParams.set('srsearch', query);
    url.searchParams.set('srlimit', String(limit ?? 5));
    url.searchParams.set('srprop', 'snippet|wordcount');
    url.searchParams.set('format', 'json');
    url.searchParams.set('origin', '*');

    const res = await fetch(url.toString());
    const data = (await res.json()) as {
      query: {
        searchinfo: { totalhits: number };
        search: { title: string; snippet: string; pageid: number; wordcount: number }[];
      };
    };

    return {
      results: data.query.search.map((r) => ({
        title: r.title,
        snippet: r.snippet.replace(/<[^>]+>/g, ''), // strip HTML tags from snippet
        pageId: r.pageid,
        wordCount: r.wordcount,
      })),
      totalHits: data.query.searchinfo.totalhits,
    };
  },
});

export const fetchArticleTool = createTool({
  id: 'fetch-article',
  description:
    'Fetch the full introduction and summary of a Wikipedia article by its title or page ID. Use this after web-search to read article content.',
  inputSchema: z.object({
    title: z.string().optional().describe('Wikipedia article title'),
    pageId: z.number().optional().describe('Wikipedia page ID (from web-search results)'),
  }),
  outputSchema: z.object({
    title: z.string(),
    extract: z.string(),
    url: z.string(),
  }),
  execute: async ({ title, pageId }) => {
    const url = new URL(WIKI_API);
    url.searchParams.set('action', 'query');
    url.searchParams.set('prop', 'extracts|info');
    url.searchParams.set('exintro', 'true');
    url.searchParams.set('explaintext', 'true');
    url.searchParams.set('inprop', 'url');
    url.searchParams.set('format', 'json');
    url.searchParams.set('origin', '*');

    if (pageId) {
      url.searchParams.set('pageids', String(pageId));
    } else if (title) {
      url.searchParams.set('titles', title);
    } else {
      throw new Error('Provide either title or pageId');
    }

    const res = await fetch(url.toString());
    const data = (await res.json()) as {
      query: {
        pages: Record<
          string,
          { title: string; extract: string; fullurl: string }
        >;
      };
    };

    const page = Object.values(data.query.pages)[0];
    return {
      title: page.title,
      extract: page.extract ?? 'No content found.',
      url: page.fullurl ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
    };
  },
});
