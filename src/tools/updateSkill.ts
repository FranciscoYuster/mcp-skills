import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { execCli } from "../utils/execCli.js";

export function registerUpdateSkill(server: McpServer) {
  server.tool(
    "updateSkill",
    "Actualiza un skill instalado usando su ID (owner/repo@skill)",
    {
      skillId: z.string().describe("ID del skill a actualizar, ej: owner/repo@skill"),
    },
    async ({ skillId }) => {
      try {
        // Verificar si skills CLI está disponible, si no, error
        try {
          await execCli("npx skills --version", 5000);
        } catch {
          return {
            content: [
              {
                type: "text",
                text: `✗ Error: skills CLI no está instalado. Instálalo con 'npm install -g @skillssh/cli'` ,
                isError: true,
              },
            ],
          };
        }

        // Actualizar el skill
        const output = await execCli(`npx skills update ${skillId}`, 90000);
        return {
          content: [
            {
              type: "text",
              text: output || `✓ Skill '${skillId}' actualizado correctamente.`,
            },
          ],
        };
      } catch (err: any) {
        return {
          content: [
            {
              type: "text",
              text: `✗ Error actualizando skill '${skillId}':\n${err.message}\n\nAsegúrate de que el ID es válido y el skill está instalado.`,
              isError: true,
            },
          ],
        };
      }
    }
  );
}
