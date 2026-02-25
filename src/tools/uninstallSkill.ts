import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { execCli } from "../utils/execCli.js";

export function registerUninstallSkill(server: McpServer) {
  server.tool(
    "uninstallSkill",
    "Desinstala un skill instalado usando su ID (owner/repo@skill)",
    {
      skillId: z.string().describe("ID del skill a desinstalar, ej: owner/repo@skill"),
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

        // Desinstalar el skill
        const output = await execCli(`npx skills remove ${skillId}`, 60000);
        return {
          content: [
            {
              type: "text",
              text: output || `✓ Skill '${skillId}' desinstalado correctamente.`,
            },
          ],
        };
      } catch (err: any) {
        return {
          content: [
            {
              type: "text",
              text: `✗ Error desinstalando skill '${skillId}':\n${err.message}\n\nAsegúrate de que el ID es válido y el skill está instalado.`,
              isError: true,
            },
          ],
        };
      }
    }
  );
}
