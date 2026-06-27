import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-lg space-y-6">
        <p className="text-sm font-medium uppercase tracking-widest text-blue-600">
          Work in progress
        </p>

        <h1 className="text-4xl font-bold text-blue-600">Job Visa</h1>

        <p className="text-lg text-gray-600">
          A remote job board is being built here. More features and polish are
          on the way.
        </p>

        <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
          {/* <Link
            href="/jobs"
            className="cursor-not-allowed opacity-50 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Browse jobs
          </Link> */}
          <a
            href="https://github.com/MiladJoodi/Remote-JobBoard"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
