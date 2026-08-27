import { getAllContact } from "@/db/queries";
import { updateContactAction } from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { unitLabel, type Unit } from "@/lib/units";

export default async function AdminContactPage() {
  const rows = await getAllContact();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-navy">İletişim</h1>
      {rows.map((row) => (
        <form
          key={row.id}
          action={updateContactAction}
          className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10"
        >
          <h2 className="font-semibold">{unitLabel(row.unit as Unit)}</h2>
          <input type="hidden" name="id" value={row.id} />
          <Label>Adres</Label>
          <Input name="address" defaultValue={row.address} className="h-10 bg-white" />
          <Label>Telefon</Label>
          <Input name="phone" defaultValue={row.phone} className="h-10 bg-white" />
          <Label>E-posta</Label>
          <Input name="email" defaultValue={row.email} className="h-10 bg-white" />
          <Label>Harita URL</Label>
          <Input name="mapLocation" defaultValue={row.mapLocation} className="h-10 bg-white" />
          <Label>LinkedIn</Label>
          <Input name="linkedinUrl" defaultValue={row.linkedinUrl} className="h-10 bg-white" />
          <Label>WhatsApp</Label>
          <Input name="whatsappUrl" defaultValue={row.whatsappUrl} className="h-10 bg-white" />
          <Button type="submit" className="h-10">Kaydet</Button>
        </form>
      ))}
    </div>
  );
}
