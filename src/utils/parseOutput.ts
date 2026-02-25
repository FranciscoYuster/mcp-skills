import type { Skill } from "../types/skill.js";

/**
 * Parses the output of `npx skills find <query>` into a list of Skill objects.
 * Adapts to the actual CLI output format.
 */
export function parseSkillsOutput(raw: string): Skill[] {
  const lines = raw.trim().split("\n").filter(Boolean);
  const skills: Skill[] = [];

  for (const line of lines) {
    try {
      const parsed = JSON.parse(line);
      skills.push(parsed);
      continue;
    } catch {}

    const match = line.match(/^([^\s]+)\s*[-–]?\s*(.*)$/);
    if (match) {
      skills.push({
        id: match[1].trim(),
        description: match[2]?.trim() || undefined,
      });
    }
  }

  return skills;
}
