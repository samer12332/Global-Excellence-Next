import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <section className="container-lux py-24">
      <EmptyState title="Page not found" message="The requested country or company could not be found." />
      <div className="mt-6 text-center">
        <Link href="/" className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-2 text-sm text-gold hover:bg-gold/20">Return Home</Link>
      </div>
    </section>
  );
}