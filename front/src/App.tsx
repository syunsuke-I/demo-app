import { Routes, Route } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import Home from "./pages/Home";
import DbStatus from "./pages/DbStatus";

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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/db-status" element={<DbStatus />} />
      </Routes>
    </div>
  );
}
