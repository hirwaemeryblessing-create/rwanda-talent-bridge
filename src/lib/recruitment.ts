import { z } from "zod";
export const jobFormSchema = z.object({
  title: z.string().trim().min(2, "Enter a job title.").max(160),
  description: z.string().trim().min(20, "Describe the job in at least 20 characters.").max(20000),
  positions: z.number().int().min(1).max(10000),
  min_experience: z.number().int().min(0).max(60),
  salary_min: z.number().int().min(0).nullable(),
  salary_max: z.number().int().min(0).nullable(),
  deadline: z.string().nullable(),
}).refine(v => v.salary_min === null || v.salary_max === null || v.salary_max >= v.salary_min, { message: "Maximum salary cannot be less than minimum salary.", path: ["salary_max"] });
export function validateJob(input: z.input<typeof jobFormSchema>, today = new Date().toISOString().slice(0,10)) {
  const parsed = jobFormSchema.parse(input);
  if (parsed.deadline && parsed.deadline < today) throw new Error("Choose an application deadline today or later.");
  return parsed;
}
export function kigaliDateTime(value: string) {
  return new Date(`${value}:00+02:00`).toISOString();
}
export function safeInternalLink(link: string | null) { return link && link.startsWith("/") && !link.startsWith("//") && !link.includes("\\") ? link : null; }
