
"use client";

import { PRODUCTS } from '@/lib/products';
import { ProductCard } from '@/components/product/ProductCard';

export function FeaturedDeals() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-secondary mb-4">Hand-Picked</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter mb-4">Trending Deals</h2>
          <div className="w-12 h-[2px] bg-secondary" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {PRODUCTS.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
