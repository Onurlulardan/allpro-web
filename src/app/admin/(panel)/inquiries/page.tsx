import { getInquiries } from "@/db/queries";
import { deleteInquiryAction } from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";

export default async function AdminInquiriesPage() {
  const rows = await getInquiries();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-navy">Gelen mesajlar</h1>
      {rows.length === 0 ? (
        <p className="text-muted-foreground">Henüz mesaj yok.</p>
      ) : (
        rows.map((row) => (
          <article key={row.id} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-navy">{row.subject}</h2>
                <p className="text-sm text-muted-foreground">
                  {row.name} · {row.email} · {row.phone}
                </p>
              </div>
              <form action={deleteInquiryAction}>
                <input type="hidden" name="id" value={row.id} />
                <Button type="submit" variant="destructive" className="h-8">
                  Sil
                </Button>
              </form>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm">{row.message}</p>
          </article>
        ))
      )}
    </div>
  );
}
