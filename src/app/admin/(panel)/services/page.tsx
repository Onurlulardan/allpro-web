import { getAllServices } from "@/db/queries";
import { deleteServiceAction, saveServiceAction } from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default async function AdminServicesPage() {
  const rows = await getAllServices();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-navy">Hizmetler</h1>
      <form action={saveServiceAction} className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10">
        <h2 className="font-semibold">Yeni hizmet</h2>
        <UnitFields />
        <Label>Başlık</Label>
        <Input name="title" required className="h-10 bg-white" />
        <Label>Açıklama</Label>
        <Textarea name="description" className="bg-white" />
        <Label>Maddeler (satır satır)</Label>
        <Textarea name="items" className="bg-white" />
        <Label>Sıra</Label>
        <Input name="sortOrder" type="number" defaultValue={0} className="h-10 bg-white" />
        <Label>Görsel</Label>
        <Input name="image" type="file" accept="image/*" className="h-10 bg-white" />
        <Button type="submit" className="h-10">Ekle</Button>
      </form>
      {rows.map((row) => (
        <div key={row.id} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
          <form action={saveServiceAction} className="space-y-3">
            <input type="hidden" name="id" value={row.id} />
            <UnitFields defaultValue={row.unit} />
            <Label>Başlık</Label>
            <Input name="title" defaultValue={row.title} className="h-10 bg-white" />
            <Label>Açıklama</Label>
            <Textarea name="description" defaultValue={row.description} className="bg-white" />
            <Label>Maddeler</Label>
            <Textarea
              name="items"
              defaultValue={row.items.map((item) => item.text).join("\n")}
              className="bg-white"
            />
            <Label>Sıra</Label>
            <Input name="sortOrder" type="number" defaultValue={row.sortOrder} className="h-10 bg-white" />
            <Input name="image" type="file" accept="image/*" className="h-10 bg-white" />
            <Button type="submit" className="h-10">Kaydet</Button>
          </form>
          <form action={deleteServiceAction} className="mt-3">
            <input type="hidden" name="id" value={row.id} />
            <Button type="submit" variant="destructive" className="h-9">
              Sil
            </Button>
          </form>
        </div>
      ))}
    </div>
  );
}

function UnitFields({ defaultValue = "energy" }: { defaultValue?: string }) {
  return (
    <div>
      <Label>Kulvar</Label>
      <select name="unit" defaultValue={defaultValue} className="h-10 w-full rounded-lg border bg-white px-2 text-sm">
        <option value="energy">Enerji</option>
        <option value="automation">Otomasyon</option>
      </select>
    </div>
  );
}
