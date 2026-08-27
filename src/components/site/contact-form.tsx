"use client";

import { useState } from "react";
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
  "h-11 w-full border border-white/15 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-gold";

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
        <input name="name" required placeholder="Ad soyad" className={field} />
        <input name="company" placeholder="Şirket" className={field} />
        <input name="email" type="email" required placeholder="E-posta" className={field} />
        <input name="phone" required placeholder="Telefon" className={field} />
      </div>
      <select name="subject" required defaultValue="" className={field}>
        <option value="" disabled>
          Konu
        </option>
        {SUBJECTS.map((subject) => (
          <option key={subject} value={subject} className="bg-[#121a22]">
            {subject}
          </option>
        ))}
      </select>
      <textarea
        name="message"
        required
        rows={6}
        placeholder="Mesaj"
        className={`${field} h-auto py-3`}
      />
      <label className="flex items-start gap-2 text-xs text-white/45">
        <input type="checkbox" name="consent" required className="mt-0.5" />
        Kişisel verilerimin dönüş için işlenmesine izin veriyorum.
      </label>
      <button
        type="submit"
        disabled={loading}
        className="h-12 w-full bg-gold text-sm font-semibold tracking-[0.2em] text-navy uppercase disabled:opacity-50"
      >
        {loading ? "Gönderiliyor" : "Dosyayı ilet"}
      </button>
    </form>
  );
}
