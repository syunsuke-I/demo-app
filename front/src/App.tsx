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

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <p>{data.message}</p>;
}

export default function App() {
  return (
    <div>
      <header>
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>
      <main>
        <SignedIn>
          <HelloWorld />
        </SignedIn>
      </main>
    </div>
  );
}
