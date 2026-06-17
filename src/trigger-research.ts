import { researchAgent } from './mastra/agents/research-agent.js';

const task = 'Research the history and technical details of Large Language Models (LLMs). How do they work, when were they developed, and what are the major milestones?';

console.log('Task:', task);
console.log('\nResearching...\n');

const result = await researchAgent.generate(task);

console.log(result.text);
