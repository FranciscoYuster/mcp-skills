import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { execCli } from "../utils/execCli.js";
import { parseSkillsOutput } from "../utils/parseOutput.js";

export function registerFindSkills(server: McpServer) {

  server.tool(
    "findSkills",
    "Busca skills en el ecosistema skills.sh por palabra clave",
    {
      query: z.string().describe("Palabra clave para buscar skills"),
    },
    async ({ query }) => {
      const output = await execCli(`npx skills find ${query}`);
      const skills = parseSkillsOutput(output);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(skills, null, 2),
          },
        ],
      };
    }
  );
}
