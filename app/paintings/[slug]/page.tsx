import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { paintings, getPaintingBySlug } from "@/data/paintings";
import PaintingDetailClient from "@/components/PaintingDetailClient";
import ContactButton from "@/components/ContactButton";
import listings from "@/data/listings.json";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return paintings.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const painting = getPaintingBySlug(slug);
  if (!painting) return { title: "Not Found" };
  return { title: "Work — Paira's Paintings" };
}

export default async function PaintingDetailPage({ params }: Props) {
  const { slug } = await params;
  const painting = getPaintingBySlug(slug);
  if (!painting) return notFound();

  // Details appear only once a painting has a title, size and price.
  const listing = listings[painting.id as keyof typeof listings];
  const ready = listing.title && listing.widthIn && listing.heightIn && listing.price;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <PaintingDetailClient painting={painting} />

      {ready && (
        <div className="max-w-2xl mx-auto mt-12 text-center">
          <h1 className="font-serif font-semibold text-4xl text-charcoal mb-3">{listing.title}</h1>
          <p className="font-sans text-charcoal/60 mb-1">
            {[`${listing.widthIn} × ${listing.heightIn} in`, listing.medium].filter(Boolean).join(" · ")}
          </p>
          <p className="font-serif text-2xl text-sienna mb-8">${listing.price} + shipping</p>
          <ContactButton paintingTitle={listing.title!} />
        </div>
      )}
    </div>
  );
}
