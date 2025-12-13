import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getHealth } from "../api/health";

export default function DbStatus() {
  const { data, isPending, error } = useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
  });

  return (
    <main className="flex flex-col items-center justify-center px-6 py-16">
      <h2 className="mb-8 text-3xl font-bold text-gray-800">Database Status</h2>

      {isPending && (
        <div className="flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-600">
          Error: {error.message}
        </div>
      )}

      {data && (
        <div className="rounded-xl bg-white p-8 shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-gray-600">Status:</span>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  data.status === "ok"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {data.status}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-600">Database:</span>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  data.database === "connected"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {data.database}
              </span>
            </div>
          </div>
        </div>
      )}

      <Link
        to="/"
        className="mt-8 rounded-lg bg-gray-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
      >
        Back to Home
      </Link>
    </main>
  );
}
