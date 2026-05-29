"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { users } from "@/lib/mock-data";
import { useAuthStore } from "@/stores/authStore";

export default function LoginPage() {
  const router = useRouter();
  const search = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const [showPassword, setShowPassword] = useState(false);
  const [identifier, setIdentifier] = useState("");

  function submit() {
    const found = users.find((user) => user.email === identifier || user.username === identifier) || users[0];
    login({ fullName: found.fullName, username: found.username, email: found.email, phone: found.phone, gender: found.gender, city: found.city, walletBalance: found.walletBalance });
    toast.success("Welcome back to Nukta.Shop");
    router.push(search.get("redirect") || "/account");
  }

  return (
    <section className="mx-auto flex min-h-[75vh] max-w-md items-center px-4">
      <div className="glass w-full rounded-lg p-6">
        <h1 className="text-3xl font-black">Login</h1>
        <p className="mt-2 text-sm text-slate-400">Use your email or username. Demo accepts any password.</p>
        <div className="mt-6 grid gap-4">
          <Input placeholder="Email or Username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} />
          <div className="relative">
            <Input type={showPassword ? "text" : "password"} placeholder="Password" />
            <button className="absolute right-3 top-2.5 text-slate-400" onClick={() => setShowPassword((value) => !value)} type="button" aria-label="Toggle password">
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" className="accent-emerald" /> Remember Me</label>
            <a href="#" className="text-emerald">Forgot Password?</a>
          </div>
          <Button onClick={submit}>Login</Button>
          <p className="text-center text-sm text-slate-400">New here? <Link href="/signup" className="text-emerald">Create account</Link></p>
        </div>
      </div>
    </section>
  );
}
