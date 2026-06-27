import "dotenv/config";
import { prisma } from "@/lib/prisma";

console.log(process.env.DATABASE_URL);
async function main() {
  await prisma.job.create({
    data: {
      slug: "frontend-developer",
      title: "Frontend Developer",
      company: "Test Company",
      location: "Remote",
      remote: true,
      description: "React and Next.js developer",
      url: "https://example.com",
      tags: ["React", "Next.js"],
      jobType: "FULL_TIME",
    },
  });
}

main()
  .then(() => console.log("Seed done"))
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });