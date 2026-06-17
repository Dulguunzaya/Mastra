import { Agent } from '@mastra/core/agent';
import { SMALL_TALK_INSTRUCTIONS } from '../instructions/small-talk';
// import { Memory } from '@mastra/memory'
// import { createTool } from '@mastra/core/tools'
// import { z } from 'zod'

// ---------------------------------------------------------------------------
// All Agent constructor properties (as of Mastra docs, 2026-06)
// ---------------------------------------------------------------------------
//
// REQUIRED
//   name          string                          — display name (also used as id if id omitted)
//   instructions  string | fn(ctx) => string      — system prompt / agent persona
//   model         string | fn(ctx) => model       — LLM in "provider/model" format
//
// OPTIONAL — identity
//   id            string                          — unique id (defaults to name)
//   description   string                          — purpose summary shown in UIs / clients
//   metadata      Record<string,unknown> | fn(ctx)— labels for filtering agents in clients
//
// OPTIONAL — capabilities
//   tools         Record<string, Tool> | fn(ctx)  — tools the agent can call
//   agents        Record<string, Agent> | fn(ctx) — sub-agents the agent can delegate to
//   workflows     Record<string, Workflow>| fn(ctx)— workflows the agent can execute
//
// OPTIONAL — memory
//   memory        MastraMemory | fn(ctx)          — conversation memory module
//
// OPTIONAL — execution defaults
//   defaultOptions                AgentExecutionOptions | fn(ctx)  — defaults for stream() / generate()
//   defaultGenerateOptionsLegacy  AgentGenerateOptions | fn(ctx)   — defaults for generateLegacy()
//   defaultStreamOptionsLegacy    AgentStreamOptions | fn(ctx)     — defaults for streamLegacy()
//
// OPTIONAL — pipeline hooks
//   inputProcessors   (Processor|ProcessorWorkflow)[] | fn(ctx)  — pre-process / validate messages
//   outputProcessors  (Processor|ProcessorWorkflow)[] | fn(ctx)  — post-process / validate output
//   maxProcessorRetries  number                                   — max retries for processor LLM steps
//   transform         ToolPayloadTransformPolicy                  — shared tool payload transform policy
//
// OPTIONAL — evaluation & observability
//   scorers       MastraScorers | fn(ctx)         — scoring config for evals / telemetry
//
// OPTIONAL — voice / multimodal
//   voice         CompositeVoice                  — speech input/output settings
//
// OPTIONAL — schema & editor
//   requestContextSchema  StandardJSONSchemaV1    — JSON Schema to validate RequestContext; throws if invalid
//   editor        false | { instructions?: boolean; tools?: boolean | { description?: boolean } }
//                                                 — controls whether UI editors can override instructions/tools
//
// OPTIONAL — runtime (auto-injected, rarely set manually)
//   mastra        Mastra                          — reference to the Mastra runtime instance
// ---------------------------------------------------------------------------

export const testAgent = new Agent({
  // --- Identity ---
  id: 'test-agent',
  name: 'Test Agent',
  description: 'A general-purpose assistant for testing Mastra agent features.',

  // --- Persona ---
  instructions: SMALL_TALK_INSTRUCTIONS + `You are a helpful, concise assistant.
You answer questions clearly, admit uncertainty when unsure, and never make up facts.
Keep responses brief unless the user explicitly asks for detail.`,

  // --- Model ---
  // Format: 'provider/model-name'
  // Examples: 'openai/gpt-4o', 'anthropic/claude-sonnet-4-6', 'google/gemini-2.5-pro'
  model: 'google/gemini-2.0-flash',

  // --- Tools (uncomment to add) ---
  // tools: {
  //   getCurrentTime: createTool({
  //     id: 'getCurrentTime',
  //     description: 'Returns the current UTC time.',
  //     inputSchema: z.object({}),
  //     execute: async () => ({ time: new Date().toISOString() }),
  //   }),
  // },

  // --- Sub-agents (uncomment to add) ---
  // agents: {
  //   researchAgent,
  //   summaryAgent,
  // },

  // --- Memory (uncomment to enable) ---
  // memory: new Memory({
  //   options: {
  //     lastMessages: 20,          // how many recent messages to keep in context
  //     observationalMemory: true, // compress old messages into dense observations
  //   },
  // }),

  // --- Execution defaults ---
  // defaultOptions: {
  //   maxSteps: 5,         // max agent loop steps per call
  //   temperature: 0.7,
  // },

  // --- Editor permissions ---
  // editor: false,  // disallow UI overrides entirely
  // editor: { instructions: true, tools: true },  // allow both

  // --- Metadata (for filtering in multi-agent UIs) ---
  // metadata: {
  //   team: 'platform',
  //   env: 'development',
  // },
})
