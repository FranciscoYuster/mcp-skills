#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { registerFindSkills } from "./tools/findSkills.js";
import { registerInstallSkill } from "./tools/installSkill.js";
import { registerSelectSkill } from "./tools/selectSkill.js";
import { registerUninstallSkill } from "./tools/uninstallSkill.js";
import { registerInstalledSkillsResource } from "./resources/installedSkills.js";
import { registerAnalyzeProjectStack } from "./tools/analyzeProjectStack.js";
import { registerUpdateSkill } from "./tools/updateSkill.js";
import { registerConfirmInstallPrompt } from "./prompts/confirmInstall.js";

const server = new McpServer({
  name: "mcp-skills",
  version: "1.0.0",
});

registerFindSkills(server);
registerInstallSkill(server);
registerSelectSkill(server);

registerUninstallSkill(server);
registerUpdateSkill(server);
registerAnalyzeProjectStack(server);

registerInstalledSkillsResource(server);

registerConfirmInstallPrompt(server);

const transport = new StdioServerTransport();
await server.connect(transport);
