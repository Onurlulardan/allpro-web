import { getAllAbout, getHighlights } from "@/db/queries";
import {
  replaceHighlightsAction,
  updateAboutAction,
} from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { unitLabel, type Unit } from "@/lib/units";

export default async function AdminAboutPage() {
  const [rows, highlights] = await Promise.all([getAllAbout(), getHighlights()]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-navy">Hakkımızda</h1>
      {rows.map((row) => (
        <form
          key={row.id}
          action={updateAboutAction}
          className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10"
        >
          <h2 className="font-semibold">{unitLabel(row.unit as Unit)}</h2>
          <input type="hidden" name="id" value={row.id} />
          <Label>Başlık</Label>
          <Input name="title" defaultValue={row.title} className="h-10 bg-white" />
          <Label>Metin</Label>
          <Textarea name="description" defaultValue={row.description} rows={6} className="bg-white" />
          <Label>Vizyon</Label>
          <Textarea name="vision" defaultValue={row.vision} className="bg-white" />
          <Label>Misyon</Label>
          <Textarea name="mission" defaultValue={row.mission} className="bg-white" />
          <Label>Görsel</Label>
          <Input name="image" type="file" accept="image/*" className="h-10 bg-white" />
          <Button type="submit" className="h-10">Kaydet</Button>
        </form>
      ))}
      <form
        action={replaceHighlightsAction}
        className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10"
      >
        <h2 className="font-semibold">Öne çıkan maddeler (her satır bir madde)</h2>
        <Textarea
          name="highlights"
          defaultValue={highlights.map((item) => item.text).join("\n")}
          rows={6}
          className="bg-white"
        />
        <Button type="submit" className="h-10">Maddeleri kaydet</Button>
      </form>
    </div>
  );
}
