import { z } from "zod";
import { jobSchema } from "../lib/validators/job";

const sample = z.object({
  jobs: z.array(z.object({
    id: z.number().int(),
    title: z.string(),
    organization: z.string(),
    url: z.string().url(),
    description_text: z.string().nullish(),
    remote: z.boolean(),
    country: z.string(),
  })),
  next_cursor: z.string().nullable(),
});

const key = (company: string, title: string) =>
  JSON.stringify([company, title].map(s => s.trim().toLowerCase().replace(/\s+/g, " ")));

async function read(url: URL | string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${response.status} from ${new URL(url).host}`);
  return response.json();
}

async function preview() {
  const { jobs } = z.object({
    jobs: z.array(z.object({ company_name: z.string(), title: z.string() })),
  }).parse(await read("https://remotive.com/api/remote-jobs"));
  const remotive = new Set(jobs.map(j => key(j.company_name, j.title)));
  const url = new URL("https://api.thejobsapi.com/v1/demo/jobs?remote=true&limit=100");
  const seen = new Set<number>();
  const cursors = new Set<string>();
  const rows = [];
  while (true) {
    const page = sample.parse(await read(url));
    for (const job of page.jobs) {
      if (!job.remote || job.country !== "US" || seen.has(job.id)) continue;
      seen.add(job.id);
      const result = jobSchema.safeParse({
        slug: `thejobsapi-${job.id}`,
        title: job.title,
        company: job.organization,
        remote: true,
        description: job.description_text?.trim(),
        url: job.url,
      });
      if (!result.success) continue;
      const { company, title } = result.data;
      rows.push({ company, title, alsoOnRemotive: remotive.has(key(company, title)) });
    }
    if (!page.next_cursor) break;
    if (cursors.has(page.next_cursor)) throw new Error("Repeated sample cursor");
    cursors.add(page.next_cursor);
    url.searchParams.set("cursor", page.next_cursor);
  }
  console.log(`${jobs.length} Remotive jobs, ${rows.length} valid remote US sample jobs`);
  console.table(rows);
}

preview().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
