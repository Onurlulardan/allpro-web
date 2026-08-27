import Link from "next/link";
import { Kicker } from "@/components/site/primitives";

export default function NotFound() {
  return (
    <div className="site-public flex min-h-screen flex-col justify-center px-6 md:px-16">
      <Kicker>404</Kicker>
      <h1 className="mt-5 max-w-xl text-5xl leading-tight font-semibold tracking-tight md:text-6xl">
        Sayfa bulunamadı
      </h1>
      <Link href="/" className="btn-gold mt-8 w-fit">
        Ana sayfaya dön
      </Link>
    </div>
  );
}
