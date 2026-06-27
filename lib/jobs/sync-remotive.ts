import { prisma } from "@/lib/prisma";
import { fetchRemotiveJobs } from "./fetch-remotive";
import { analyzeJob } from "@/lib/ai/analyze-job";
import { stripHtml } from "../stripHtml";

export async function syncRemotiveJobs() {
  const jobs = await fetchRemotiveJobs();

  for (const job of jobs) {

    const ai = await analyzeJob(stripHtml(job.description));

    await prisma.job.upsert({
      where: { slug: job.slug || job.id.toString() },
      update: {
        ...ai,
        description: job.description,
      },
      create: {
        slug: job.slug || job.id.toString(),
        url: job.url,
        description: job.description,
        ...ai,
      },
    });
  }

  return jobs.length;
}