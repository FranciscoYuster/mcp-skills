import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { readFile } from "fs/promises";
import path from "path";

const recommendedSkills: Record<string, string[]> = {
  "next": ["vercel/nextjs@deploy"],
  "react": ["vercel/react@deploy"],
  "express": ["expressjs/express@deploy"],
  // Agrega más mapeos stack → skills aquí
};

function detectStack(pkg: any): string[] {
  const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  const stack: string[] = [];
  if (deps.includes("next")) stack.push("next");
  if (deps.includes("react")) stack.push("react");
  if (deps.includes("express")) stack.push("express");
  // Agrega más detecciones aquí
  return stack;
}

export function registerAnalyzeProjectStack(server: McpServer) {
  server.tool(
    "analyzeProjectStack",
    "Analiza el package.json y recomienda skills según el stack detectado.",
    {},
    async () => {
      try {
        const pkgPath = path.resolve(process.cwd(), "package.json");
        const pkgRaw = await readFile(pkgPath, "utf-8");
        const pkg = JSON.parse(pkgRaw);
        const stack = detectStack(pkg);
        let skills: string[] = [];
        stack.forEach(s => {
          if (recommendedSkills[s]) skills.push(...recommendedSkills[s]);
        });
        return {
          content: [
            {
              type: "text",
              text: `Stack detectado: ${stack.join(", ") || "(ninguno)"}\nSkills recomendadas: ${skills.join(", ") || "(ninguna)"}`,
            },
          ],
        };
      } catch (err: any) {
        return {
          content: [
            {
              type: "text",
              text: `✗ Error analizando el stack: ${err.message}`,
              isError: true,
            },
          ],
        };
      }
    }
  );
}
