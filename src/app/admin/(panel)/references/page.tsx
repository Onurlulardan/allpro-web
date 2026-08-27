import { getAllReferences } from "@/db/queries";
import {
  deleteReferenceAction,
  saveReferenceAction,
} from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminReferencesPage() {
  const rows = await getAllReferences();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-navy">Referanslar</h1>
      <form action={saveReferenceAction} className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10">
        <h2 className="font-semibold">Yeni referans</h2>
        <select name="unit" className="h-10 w-full rounded-lg border bg-white px-2 text-sm">
          <option value="energy">Enerji</option>
          <option value="automation">Otomasyon</option>
        </select>
        <Label>Ad</Label>
        <Input name="title" required className="h-10 bg-white" />
        <Label>Sıra</Label>
        <Input name="sortOrder" type="number" defaultValue={0} className="h-10 bg-white" />
        <Label>Logo</Label>
        <Input name="logo" type="file" accept="image/*" className="h-10 bg-white" />
        <Button type="submit" className="h-10">Ekle</Button>
      </form>
      {rows.map((row) => (
        <div key={row.id} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
          <form action={saveReferenceAction} className="space-y-3">
            <input type="hidden" name="id" value={row.id} />
            <select name="unit" defaultValue={row.unit} className="h-10 w-full rounded-lg border bg-white px-2 text-sm">
              <option value="energy">Enerji</option>
              <option value="automation">Otomasyon</option>
            </select>
            <Input name="title" defaultValue={row.title} className="h-10 bg-white" />
            <Input name="sortOrder" type="number" defaultValue={row.sortOrder} className="h-10 bg-white" />
            <Input name="logo" type="file" accept="image/*" className="h-10 bg-white" />
            <Button type="submit" className="h-10">Kaydet</Button>
          </form>
          <form action={deleteReferenceAction} className="mt-3">
            <input type="hidden" name="id" value={row.id} />
            <Button type="submit" variant="destructive" className="h-9">Sil</Button>
          </form>
        </div>
      ))}
    </div>
  );
}
