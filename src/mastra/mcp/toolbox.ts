import { MCPClient } from "@mastra/mcp";

const mcpUrl = process.env.MCP_SERVER_URL!;

export const toolboxMCPClient = new MCPClient({
  id: "test-mcp-client",
  servers: {
    toolbox: {
      url: new URL(mcpUrl),
    },
  },
});
