"use client";

import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { pakistaniCities } from "@/lib/constants";
import { useAuthStore } from "@/stores/authStore";

export default function AccountSettingsPage() {
  const user = useAuthStore((state) => state.user);
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-black">Profile Settings</h1>
      <form className="glass mt-8 grid gap-4 rounded-lg p-6 sm:grid-cols-2">
        <Input defaultValue={user?.fullName} placeholder="Full Name" />
        <Input defaultValue={user?.username} placeholder="Username" />
        <Input defaultValue={user?.email} type="email" placeholder="Email" />
        <Input defaultValue={user?.phone} placeholder="Phone" />
        <Select defaultValue={user?.city || "Karachi"}>{pakistaniCities.map((city) => <option key={city}>{city}</option>)}</Select>
        <Input type="password" placeholder="New Password" />
        <Textarea className="sm:col-span-2" placeholder="Default delivery address" rows={4} />
        <Button className="sm:col-span-2" type="button">Save Changes</Button>
      </form>
    </section>
  );
}
