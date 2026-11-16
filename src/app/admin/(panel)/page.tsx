import Link from "next/link";
import {
  getAllProjects,
  getAllReferences,
  getAllServices,
  getInquiries,
} from "@/db/queries";

export default async function AdminHomePage() {
  const [services, projects, references, messages] = await Promise.all([
    getAllServices(),
    getAllProjects(),
    getAllReferences(),
    getInquiries(),
  ]);

  const stats = [
    { label: "Hizmet", value: services.length, href: "/admin/services" },
    { label: "Proje", value: projects.length, href: "/admin/projects" },
    { label: "Referans", value: references.length, href: "/admin/references" },
    { label: "Gelen mesaj", value: messages.length, href: "/admin/inquiries" },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-navy">Özet</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border-l-4 border-gold bg-card p-5 ring-1 ring-foreground/10"
          >
            <div className="text-3xl font-semibold text-navy">{stat.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
