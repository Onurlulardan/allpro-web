"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Unit } from "@/lib/units";

const SUBJECTS = [
  "Genel Bilgi",
  "Proje Talebi",
  "Teknik Destek",
  "İş Birliği",
  "Diğer",
];

const field =
  "h-12 w-full border border-white/12 bg-white/[0.03] px-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold";

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[12px] text-white/45">{label}</span>
      {children}
    </label>
  );
}

export function ContactForm({ unit }: { unit: Unit }) {
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, unit, consent: data.consent === "on" }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Gönderilemedi");
      toast.success(result.message);
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gönderilemedi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Ad soyad">
          <input name="name" required className={field} />
        </Field>
        <Field label="Şirket">
          <input name="company" className={field} />
        </Field>
        <Field label="E-posta">
          <input name="email" type="email" required className={field} />
        </Field>
        <Field label="Telefon">
          <input name="phone" required className={field} />
        </Field>
      </div>
      <Field label="Konu">
        <select name="subject" required defaultValue="" className={field}>
          <option value="" disabled>
            Seçin
          </option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject} className="bg-[#121a22]">
              {subject}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Mesaj">
        <textarea name="message" required rows={6} className={`${field} h-auto py-3`} />
      </Field>
      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-white/40">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-[#f4b000]" />
        Kişisel verilerimin dönüş için işlenmesine izin veriyorum.
      </label>
      <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">
        {loading ? "Gönderiliyor…" : "Gönder"}
      </button>
    </form>
  );
}
