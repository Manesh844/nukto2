import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { EASYPAISA_ACCOUNT, JAZZCASH_ACCOUNT, TAGLINE, USDT_WALLET_ADDRESS, WHATSAPP_DISPLAY } from "@/lib/constants";

export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Admin Settings</h1>
      <form className="glass mt-6 grid max-w-3xl gap-4 rounded-lg p-6 sm:grid-cols-2">
        <Input defaultValue="Nukta.Shop" placeholder="Store name" />
        <Input defaultValue={TAGLINE} placeholder="Tagline" />
        <Input defaultValue={WHATSAPP_DISPLAY} placeholder="Contact number" />
        <Input defaultValue="support@nukta.shop" placeholder="Email" />
        <Input defaultValue={EASYPAISA_ACCOUNT} placeholder="EasyPaisa account" />
        <Input defaultValue={JAZZCASH_ACCOUNT} placeholder="JazzCash account" />
        <Input className="sm:col-span-2" defaultValue={USDT_WALLET_ADDRESS} placeholder="USDT wallet address" />
        <Textarea className="sm:col-span-2" defaultValue="Free delivery on all orders — estimated delivery 3-5 business days." />
        <Input type="password" placeholder="Change admin password" />
        <Button className="sm:col-span-2" type="button">Save Settings</Button>
      </form>
    </div>
  );
}
