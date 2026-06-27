import { prisma } from "@/lib/prisma";
import { jobSchema } from "@/lib/validators/job";

export async function GET() {
  const jobs = await prisma.job.findMany({
    orderBy: { createdAt: "desc" },
  });

  return Response.json(jobs);
}

export async function POST(req: Request) {
  const body = await req.json();

  const parsed = jobSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const job = await prisma.job.create({
    data: parsed.data,
  });

  return Response.json(job);
}