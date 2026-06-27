import { prisma } from "@/lib/prisma";
import { stripHtml } from "@/lib/stripHtml";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Remote Jobs",
  description: "Browse remote job listings on Job Visa.",
};

export default async function JobsPage() {
    const res = await fetch("http://localhost:3000/api/jobs", {
        cache: "no-store",
      });

      const jobs = await res.json();

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Job Visa</h1>
            <p className="text-gray-600 mb-6">Remote job listings</p>

            <div className="grid gap-4">
                {jobs.map((job) => (
                    <div
                        key={job.id}
                        className="border rounded-xl p-5 space-y-2 hover:shadow-md transition"
                    >
                        <div className="flex justify-between items-start">
                            <Link href={`/jobs/${job.slug}`}>
                                <h2 className="text-xl font-semibold text-blue-600 hover:underline">{job.title}</h2>
                            </Link>

                            {job.remote && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                                    Remote
                                </span>
                            )}
                        </div>

                        <p className="text-gray-600">
                            {job.company} • {job.location || "No location"}
                        </p>

                        <p className="text-sm text-gray-500 line-clamp-2">
                            {stripHtml(job.description)}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {job.tags?.map((tag, i) => (
                                <span
                                    key={i}
                                    className="text-xs bg-gray-100 px-2 py-1 rounded"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between items-center pt-2">
                            <a
                                href={job.url}
                                target="_blank"
                                className="text-blue-600 text-sm hover:underline"
                            >
                                View Job
                            </a>

                            <span className="text-xs text-gray-400">
                                {job.jobType || "N/A"}
                            </span>
                        </div>

                        <div className="text-xs text-gray-400 pt-2">
                            Created: {new Date(job.createdAt).toLocaleDateString()}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}