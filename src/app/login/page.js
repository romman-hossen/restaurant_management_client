"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { postData } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const { saveUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    setError("");
    setLoading(true);

    try {
      const user = await postData("/auth/login", { email, password });
      saveUser(user);
      router.push("/");
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full space-y-5 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-extrabold text-ink">Welcome back</h1>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-sm font-medium text-coral">{error}</p>}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </Button>

        <p className="text-center text-sm text-ink/60">
          New here?{" "}
          <Link href="/register" className="font-semibold text-coral">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}
