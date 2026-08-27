import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUserId } from "@/lib/auth";
import { logoutAction } from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "/admin", label: "Özet" },
  { href: "/admin/hero", label: "Hero" },
  { href: "/admin/about", label: "Hakkımızda" },
  { href: "/admin/services", label: "Hizmetler" },
  { href: "/admin/projects", label: "Projeler" },
  { href: "/admin/references", label: "Referanslar" },
  { href: "/admin/contact", label: "İletişim" },
  { href: "/admin/inquiries", label: "Mesajlar" },
];

export default async function AdminPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  const userId = await getSessionUserId();
  if (!userId) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-56 shrink-0 bg-navy p-5 text-white md:block">
        <p className="mb-8 text-sm font-semibold tracking-wide text-gold">
          ALLPRO CMS
        </p>
        <nav className="space-y-1">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="mt-10">
          <Button type="submit" variant="outline" className="w-full text-navy">
            Çıkış
          </Button>
        </form>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b px-4 py-3 md:hidden">
          <span className="font-semibold">ALLPRO CMS</span>
          <form action={logoutAction}>
            <Button type="submit" size="sm">
              Çıkış
            </Button>
          </form>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b px-4 py-2 md:hidden">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
