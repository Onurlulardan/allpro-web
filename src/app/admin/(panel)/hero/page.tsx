import { getAllHero } from "@/db/queries";
import { updateHeroAction } from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { unitLabel, type Unit } from "@/lib/units";

export default async function AdminHeroPage() {
  const rows = await getAllHero();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-navy">Hero</h1>
      {rows.map((row) => (
        <form
          key={row.id}
          action={updateHeroAction}
          className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10"
        >
          <h2 className="font-semibold">{unitLabel(row.unit as Unit)}</h2>
          <input type="hidden" name="id" value={row.id} />
          <Label>Başlık</Label>
          <Input name="title" defaultValue={row.title} className="h-10 bg-white" />
          <Label>Alt başlık</Label>
          <Input name="subtitle" defaultValue={row.subtitle} className="h-10 bg-white" />
          <Label>Açıklama</Label>
          <Textarea name="description" defaultValue={row.description} className="bg-white" />
          <div className="grid gap-3 md:grid-cols-4">
            <div>
              <Label>Yıl</Label>
              <Input name="years" defaultValue={row.years} className="h-10 bg-white" />
            </div>
            <div>
              <Label>Proje</Label>
              <Input name="projectCount" defaultValue={row.projectCount} className="h-10 bg-white" />
            </div>
            <div>
              <Label>Kadro</Label>
              <Input name="staffCount" defaultValue={row.staffCount} className="h-10 bg-white" />
            </div>
            <div>
              <Label>Memnuniyet</Label>
              <Input name="satisfaction" defaultValue={row.satisfaction} className="h-10 bg-white" />
            </div>
          </div>
          <Label>Görsel</Label>
          <Input name="image" type="file" accept="image/*" className="h-10 bg-white" />
          <Button type="submit" className="h-10">Kaydet</Button>
        </form>
      ))}
    </div>
  );
}
