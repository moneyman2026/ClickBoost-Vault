
"use client";

import { use } from 'react';
import { PRODUCTS } from '@/lib/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const filteredProducts = PRODUCTS.filter(p => p.category.toLowerCase() === slug.toLowerCase());

  return (
    <main className="bg-background min-h-screen pt-24">
      <Navbar />
      
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-secondary mb-2 block">Vault Index</span>
            <h1 className="text-6xl font-headline font-bold tracking-tighter capitalize">{slug}</h1>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground whitespace-nowrap">Sort By:</span>
            <Select defaultValue="popular">
              <SelectTrigger className="w-[200px] rounded-none bg-white border-none shadow-sm uppercase text-[10px] tracking-widest font-bold">
                <SelectValue placeholder="Selection" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Relevant</SelectItem>
                <SelectItem value="price-low">Price Low-High</SelectItem>
                <SelectItem value="price-high">Price High-Low</SelectItem>
                <SelectItem value="discount">Highest Discount</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-20">
            {filteredProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        ) : (
          <div className="h-[40vh] flex items-center justify-center border border-dashed text-muted-foreground uppercase tracking-widest text-sm">
            No active deals in this collection today.
          </div>
        )}
      </div>
      
      <Footer />
    </main>
  );
}
