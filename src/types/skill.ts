import { z } from "zod";

export const SkillSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  description: z.string().optional(),
  installs: z.string().optional(),
  url: z.string().optional(),
  owner: z.string().optional(),
  repo: z.string().optional(),
});

export type Skill = z.infer<typeof SkillSchema>;

export const SkillListSchema = z.array(SkillSchema);
export type SkillList = z.infer<typeof SkillListSchema>;

export const InstallResultSchema = z.object({
  success: z.boolean(),
  skillId: z.string(),
  path: z.string().optional(),
  logs: z.string().optional(),
  error: z.string().optional(),
});

export type InstallResult = z.infer<typeof InstallResultSchema>;
