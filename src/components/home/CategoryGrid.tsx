
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function CategoryGrid() {
  const getCatImg = (cat: string) => {
    const id = `cat-${cat.toLowerCase()}`;
    return PlaceHolderImages.find(img => img.id === id)?.imageUrl || PlaceHolderImages[0].imageUrl;
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 border-b pb-8">
          <h2 className="text-4xl font-headline font-bold tracking-tighter">Shop by Category</h2>
          <Link href="/categories" className="text-sm uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors mt-4 md:mt-0">
            Discover all +
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.slice(0, 3).map((cat, idx) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[400px] overflow-hidden bg-muted"
            >
              <Image 
                src={getCatImg(cat)}
                alt={cat}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-white/70 text-xs uppercase tracking-[0.3em] font-bold mb-2">Collection</span>
                <h3 className="text-3xl text-white font-headline font-bold mb-6">{cat}</h3>
                <Link 
                  href={`/categories/${cat.toLowerCase()}`}
                  className="w-fit px-6 py-3 bg-white text-black text-[10px] uppercase tracking-widest font-bold transition-all hover:bg-primary"
                >
                  Explore Category
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
