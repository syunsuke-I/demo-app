import { useQuery } from "@tanstack/react-query";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { getHello } from "./api/hello";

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

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      <header className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-indigo-600">demo app</h1>
        <SignedOut>
          <SignInButton>
            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>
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
        </SignedIn>
      </main>
    </div>
  );
}
