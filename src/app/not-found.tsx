import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-public flex min-h-screen flex-col justify-center px-6 md:px-12">
      <p className="text-sm text-gold">404</p>
      <h1 className="mt-3 max-w-xl text-5xl leading-tight font-semibold md:text-6xl">
        Sayfa bulunamadı
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center bg-gold px-5 py-3 text-sm font-semibold text-navy"
      >
        Ana sayfaya dön
      </Link>
    </div>
  );
}
