import { prisma } from "@/lib/prisma";
import { fetchRemotiveJobs } from "./fetch-remotive";

export async function syncRemotiveJobs() {
  const jobs = await fetchRemotiveJobs();

  for (const job of jobs) {
    await prisma.job.upsert({
      where: {
        slug: job.slug || job.id.toString(),
      },
      update: {},
      create: {
        slug: job.slug || job.id.toString(),
        title: job.title,
        company: job.company_name,
        location: job.candidate_required_location,
        remote: true,
        description: job.description,
        url: job.url,
        tags: job.tags || [],
        jobType: "REMOTE",
      },
    });
  }

  return jobs.length;
}