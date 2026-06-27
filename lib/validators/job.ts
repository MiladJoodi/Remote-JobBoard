import { z } from "zod";

export const jobSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  company: z.string().min(1),
  location: z.string().optional(),
  remote: z.boolean().optional(),
  description: z.string().min(1),
  url: z.string().url(),
  tags: z.array(z.string()).optional(),
  jobType: z.string().optional(),
});