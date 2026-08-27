"use client";

import { useState } from "react";
import { loginAction } from "@/app/admin/(panel)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await loginAction(formData);
    if (result?.error) setError(result.error);
    setLoading(false);
  }

  return (
    <form action={onSubmit} className="space-y-4 rounded-xl bg-card p-8 ring-1 ring-foreground/10">
      <h1 className="text-2xl font-semibold text-navy">Yönetim girişi</h1>
      <div className="space-y-2">
        <Label htmlFor="email">E-posta</Label>
        <Input id="email" name="email" type="email" required className="h-10 bg-white" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Şifre</Label>
        <Input id="password" name="password" type="password" required className="h-10 bg-white" />
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <Button type="submit" disabled={loading} className="h-10 w-full">
        {loading ? "Giriş..." : "Giriş yap"}
      </Button>
    </form>
  );
}
