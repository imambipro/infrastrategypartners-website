import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container py-32 text-center">
      <h1 className="text-[40px] uppercase">Page not found</h1>
      <Link href="/" className="mt-8 inline-block bg-black px-6 py-3 text-white">Home</Link>
    </section>
  );
}
