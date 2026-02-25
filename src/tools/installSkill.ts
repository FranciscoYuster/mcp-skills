import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { execCli } from "../utils/execCli.js";

export function registerInstallSkill(server: McpServer) {
  server.tool(
    "installSkill",
    "Instala un skill desde skills.sh o GitHub usando su ID (owner/repo@skill)",
    {
      skillId: z.string().describe("ID del skill a instalar, ej: owner/repo@skill"),
    },
    async ({ skillId }) => {
      try {
        // Verificar si skills CLI está disponible, si no, instalarlo
        try {
          await execCli("npx skills --version", 5000);
        } catch {
          // Si skills no está disponible, lo instalamos primero
          await execCli("npm install -g @skillssh/cli", 60000);
        }

        // Instalar el skill con timeout más largo (120s para skills grandes)
        const output = await execCli(`npx skills add ${skillId}`, 120000);
        
        return {
          content: [
            {
              type: "text",
              text: output || `✓ Skill '${skillId}' instalado correctamente.`,
            },
          ],
        };
      } catch (err: any) {
        return {
          content: [
            {
              type: "text",
              text: `✗ Error instalando skill '${skillId}':\n${err.message}\n\nAsegúrate de que:\n- Node.js está instalado\n- Tienes conexión a internet\n- El ID del skill es válido (formato: owner/repo@skill)`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
