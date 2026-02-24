
"use client";

import { CATEGORIES } from '@/lib/products';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

export default function CategoriesPage() {
  const getCatImg = (cat: string) => {
    const id = `cat-${cat.toLowerCase()}`;
    return PlaceHolderImages.find(img => img.id === id)?.imageUrl || PlaceHolderImages[0].imageUrl;
  };

  return (
    <main className="bg-background min-h-screen pt-24">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-xl mb-16">
          <h1 className="text-5xl font-headline font-bold mb-6 tracking-tighter">Browse Collections</h1>
          <p className="text-muted-foreground">Select a category to view the most competitive deals currently verified in our vault.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[500px] overflow-hidden bg-muted"
            >
              <Image src={getCatImg(cat)} alt={cat} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <h2 className="text-4xl text-white font-headline font-bold mb-4">{cat}</h2>
                <Link 
                  href={`/categories/${cat.toLowerCase()}`}
                  className="w-full py-4 border border-white text-white text-[10px] uppercase tracking-widest font-bold text-center hover:bg-white hover:text-black transition-all"
                >
                  Enter Collection
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
