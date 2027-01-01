import { createMcpHandler, McpServer } from '@modelcontextprotocol/server'
import { z } from 'zod'
import { FRAMEWORKS, getDocPage, getExample, searchDocs, type Answer } from '@/lib/mcp/docs'

/**
 * /mcp — the EliteGrid docs as an MCP server, so an AI assistant can look up
 * the real API instead of guessing it. Public, read-only and stateless: it
 * needs no sign-in, stores nothing and sees only the arguments of each call.
 *
 * Check it with `npm run mcp:verify` while the site is running.
 */

const framework = z.enum(FRAMEWORKS).describe('The framework the project uses. "vanilla" is plain JavaScript or TypeScript.')
const version = z
  .string()
  .max(40)
  .optional()
  .describe('The installed EliteGrid version, e.g. "0.3.0", from node_modules/@elitegrid/<framework>/package.json.')

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

const reply = ({ text, isError }: Answer) => ({ content: [{ type: 'text' as const, text }], isError })

const handler = createMcpHandler(
  () => {
    const server = new McpServer({ name: 'elitegrid', title: 'EliteGrid docs', version: '1.0.0' })

    server.registerTool(
      'search_docs',
      {
        title: 'Search EliteGrid docs',
        description:
          'Search the documentation of EliteGrid, the data grid published on npm as @elitegrid/react, vue, svelte, angular and vanilla. Returns the best matching page and section names with a short extract.',
        inputSchema: z.object({
          query: z.string().min(1).max(200).describe('What to look for, e.g. "disable sorting on one column".'),
          framework,
          version,
        }),
        annotations: { title: 'Search EliteGrid docs', ...readOnly },
      },
      ({ query, framework, version }) => reply(searchDocs(query, framework, version))
    )

    server.registerTool(
      'get_doc_page',
      {
        title: 'Read an EliteGrid docs page',
        description:
          'Read one section of an EliteGrid docs page, with the code for one framework. Without a section, returns the page introduction and its list of sections.',
        inputSchema: z.object({
          page: z.string().min(1).max(100).describe('Page name as search_docs returns it, e.g. "sorting".'),
          section: z.string().max(200).optional().describe('Section heading, e.g. "Multi-column sorting".'),
          framework,
          version,
        }),
        annotations: { title: 'Read an EliteGrid docs page', ...readOnly },
      },
      ({ page, section, framework, version }) => reply(getDocPage(page, section, framework, version))
    )

    server.registerTool(
      'get_example',
      {
        title: 'Get an EliteGrid code example',
        description: 'Get an EliteGrid code example for a feature in one framework, with the modules it needs.',
        inputSchema: z.object({
          topic: z.string().min(1).max(200).describe('A feature, e.g. "sorting", "row grouping" or "inline editing".'),
          framework,
          version,
        }),
        annotations: { title: 'Get an EliteGrid code example', ...readOnly },
      },
      ({ topic, framework, version }) => reply(getExample(topic, framework, version))
    )

    return server
  },
  { responseMode: 'json', maxRequestBodySize: 64 * 1024 }
)

const serve = (request: Request) => handler.fetch(request)

export { serve as GET, serve as POST, serve as DELETE }
