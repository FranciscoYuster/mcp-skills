import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { execCli } from "../utils/execCli.js";
import { parseSkillsOutput } from "../utils/parseOutput.js";

export function registerSelectSkill(server: McpServer) {
  server.tool(
    "selectSkill",
    "Recomienda el skill más relevante para una tarea concreta",
    {
      task: z.string().describe("Descripción de la tarea para la que necesitas un skill"),
    },
    async ({ task }) => {
      const output = await execCli(`npx skills find ${task}`);
      const skills = parseSkillsOutput(output);
      const top = skills[0];

      if (!top) {
        return {
          content: [
            {
              type: "text",
              text: `No se encontró ningún skill para la tarea: "${task}"`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(top, null, 2),
          },
        ],
      };
    }
  );
}
