import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function registerConfirmInstallPrompt(server: McpServer) {
  server.prompt(
    "confirmInstall",
    "Plantilla para confirmar la instalación de un skill antes de ejecutarla",
    {
      skillId: {
        type: "string",
        description: "ID del skill a instalar",
      } as any,
    },
    async ({ skillId }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `¿Estás seguro de que deseas instalar el skill "${skillId}"?\n\nEsto ejecutará: npx skills add ${skillId}\n\nResponde con "sí" para confirmar o "no" para cancelar.`,
          },
        },
      ],
    })
  );
}
