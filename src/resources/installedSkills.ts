import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { execCli } from "../utils/execCli.js";
import { parseSkillsOutput } from "../utils/parseOutput.js";

export function registerInstalledSkillsResource(server: McpServer) {
  // Resource: list of all installed skills
  server.resource(
    "installedSkills",
    "skills://installed",
    async (uri) => {
      const output = await execCli("npx skills list");
      const skills = parseSkillsOutput(output);
      return {
        contents: [
          {
            uri: uri.href,
            text: JSON.stringify(skills, null, 2),
            mimeType: "application/json",
          },
        ],
      };
    }
  );
}
