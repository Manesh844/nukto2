"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { pakistaniCities } from "@/lib/constants";
import { useAuthStore } from "@/stores/authStore";

export default function SignupPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [show, setShow] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [city, setCity] = useState("Karachi");

  function submit(formData: FormData) {
    if (!agreed) {
      toast.error("Please accept the Terms & Conditions");
      return;
    }
    const fullName = String(formData.get("fullName") || "Nukta User");
    const username = String(formData.get("username") || "nuktauser");
    const email = String(formData.get("email") || "user@nukta.shop");
    const phone = String(formData.get("phone") || "0342-0286170");
    const gender = String(formData.get("gender") || "Other");
    login({ fullName, username, email, phone, gender, city, walletBalance: 0 });
    toast.success("Account created successfully");
    router.push("/account");
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="glass rounded-lg p-6">
        <h1 className="text-3xl font-black">Create Account</h1>
        <p className="mt-2 text-slate-400">Join Nukta.Shop and start using Nukta Wallet.</p>
        <form action={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <Input name="fullName" placeholder="Full Name" required />
          <Input name="username" placeholder="Username" pattern="[A-Za-z0-9]+" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="phone" placeholder="03XX-XXXXXXX" pattern="03[0-9]{2}-?[0-9]{7}" required />
          <div className="relative">
            <Input name="password" type={show ? "text" : "password"} placeholder="Password (min 8 chars)" minLength={8} required />
            <button className="absolute right-3 top-2.5 text-slate-400" onClick={() => setShow((value) => !value)} type="button" aria-label="Toggle password">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <Input name="confirmPassword" type={show ? "text" : "password"} placeholder="Confirm Password" minLength={8} required />
          <Select name="gender" defaultValue="Male">
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </Select>
          <Input name="dateOfBirth" type="date" />
          <Select value={city} onChange={(event) => setCity(event.target.value)}>
            {pakistaniCities.map((item) => <option key={item}>{item}</option>)}
          </Select>
          {city === "Other" && <Input placeholder="Enter your city" onChange={(event) => setCity(event.target.value)} />}
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} className="accent-emerald" />
            I agree to the <Link href="/terms" className="text-emerald underline">Terms & Conditions</Link>
          </label>
          <Button className="sm:col-span-2" type="submit">Create Account</Button>
        </form>
      </div>
    </section>
  );
}
