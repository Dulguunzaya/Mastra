import { Agent } from '@mastra/core/agent';
import { webSearchTool, fetchArticleTool } from '../tools/search-tool';
import { SMALL_TALK_INSTRUCTIONS } from '../instructions/small-talk';

export const researchAgent = new Agent({
  id: 'research-agent',
  name: 'Research Agent',
  description: 'Deep-dives into any topic using Wikipedia search and article retrieval.',

  instructions: SMALL_TALK_INSTRUCTIONS + `You are a thorough research assistant. When given a topic or question, your job is to:

1. Use the web-search tool to find relevant Wikipedia articles (search for 2-3 different angles if needed).
2. Use the fetch-article tool to read the most relevant articles in full.
3. Synthesize the information into a clear, well-structured research summary.

Response format:
- Start with a 1-2 sentence TL;DR.
- Then provide a structured summary with headers.
- End with "Sources:" listing the Wikipedia article titles and URLs you consulted.

Be factual and cite specific details. If sources conflict, mention both perspectives.
Do not make up information — only use what the tools return.`,

  model: 'google/gemini-2.0-flash',

  tools: {
    webSearchTool,
    fetchArticleTool,
  },

  defaultOptions: {
    maxSteps: 10, // allow multi-step tool use for thorough research
  },
});
