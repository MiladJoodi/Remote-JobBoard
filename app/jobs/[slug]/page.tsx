import { prisma } from "@/lib/prisma";
import { cleanJobDescription } from "@/lib/stripHtml";
import Link from "next/link";
import "./style.css";

export default async function JobPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const job = await prisma.job.findUnique({
        where: { slug },
    });

    if (!job) {
        return (
            <div className="max-w-3xl mx-auto p-6 space-y-4">
                <Link
                    href="/jobs"
                    className="inline-block text-sm text-gray-500 hover:text-blue-600"
                >
                    ← Back to jobs
                </Link>
                <div>Job not found</div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-4">
            <Link
                href="/jobs"
                className="inline-block text-sm text-gray-500 hover:text-blue-600"
            >
                ← Back to jobs
            </Link>

            <h1 className="text-3xl font-bold text-blue-600">{job.title}</h1>

            <p className="text-gray-600">
                {job.company} • {job.location}
            </p>

            {job.remote && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    Remote
                </span>
            )}

            <div className="flex gap-2 flex-wrap">
                {job.tags?.map((tag, i) => (
                    <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {tag}
                    </span>
                ))}
            </div>

            <div
                className="job-description border-t pt-4 text-gray-700"
                dangerouslySetInnerHTML={{
                    __html: cleanJobDescription(job.description),
                }}
            />

            <a
                href={job.url}
                target="_blank"
                className="text-blue-600 hover:underline"
            >
                Apply here
            </a>
        </div>
    );
}