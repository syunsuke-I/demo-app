import { useQuery } from "@tanstack/react-query";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { getHello } from "../api/hello";

function HelloWorld() {
  const { data, isPending, error } = useQuery({
    queryKey: ["hello"],
    queryFn: getHello,
  });

  if (isPending) {
    return (
      <div className="flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-4 text-red-600">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-8 shadow-lg">
      <p className="text-2xl font-semibold text-gray-800">{data.message}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center px-6 py-16">
      <SignedOut>
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800">
            Welcome to demo app
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Your simple flash card app
          </p>
        </div>
      </SignedOut>
      <SignedIn>
        <HelloWorld />
        <Link
          to="/db-status"
          className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Check DB Status
        </Link>
      </SignedIn>
    </main>
  );
}
