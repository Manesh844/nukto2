"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/stores/authStore";

export function AdminLogin() {
  const adminLogin = useAuthStore((state) => state.adminLogin);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function submit() {
    const response = await fetch("/api/auth/admin-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    if (!response.ok) {
      toast.error("Invalid admin credentials");
      return;
    }
    adminLogin();
    toast.success("Admin login successful");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="glass w-full max-w-md rounded-lg p-6">
        <h1 className="text-3xl font-black">Admin Login</h1>
        <p className="mt-2 text-sm text-slate-400">Hidden administration route for Nukta.Shop.</p>
        <div className="mt-6 grid gap-4">
          <Input placeholder="Username" value={username} onChange={(event) => setUsername(event.target.value)} />
          <Input placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <Button onClick={submit}>Login</Button>
        </div>
      </div>
    </main>
  );
}
