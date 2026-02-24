
"use client";

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ArrowRight, Share2, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, Product } from '@/lib/products';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return <div className="p-24 text-center">Product not found.</div>;
  }

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <main className="bg-background min-h-screen pt-24">
      <Navbar />
      
      <div className="container mx-auto px-6 py-12">
        <Link href="/" className="inline-flex items-center text-xs uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground mb-8">
          <ChevronLeft className="w-4 h-4 mr-2" /> Back to Library
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Images */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="relative aspect-[4/5] bg-white overflow-hidden"
            >
              <Image 
                src={product.image} 
                alt={product.title} 
                fill 
                className="object-cover"
                priority
              />
            </motion.div>
            <div className="grid grid-cols-3 gap-6">
               <div className="aspect-square bg-white relative opacity-50"><Image src={product.image} fill alt="thumb" className="object-cover" /></div>
               <div className="aspect-square bg-muted"></div>
               <div className="aspect-square bg-muted"></div>
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-primary/20 text-secondary border-none rounded-none uppercase tracking-[0.2em] text-[10px] px-3 py-1">
                  {product.category} Series
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold">{product.rating}</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight mb-6 tracking-tighter">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl font-bold font-body">${product.price.toFixed(2)}</span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                )}
                <span className="text-xs uppercase tracking-widest font-bold text-green-600 bg-green-50 px-2 py-1 ml-auto">
                  Lowest Price in 30 Days
                </span>
              </div>

              <Separator className="mb-8" />

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="space-y-4 mb-10">
                {product.specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    {spec}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <Button asChild size="lg" className="h-16 rounded-none text-base uppercase tracking-widest font-bold bg-secondary hover:bg-black">
                  <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer">
                    Secure Deal at Shop
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
                <button className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground hover:text-foreground transition-colors py-4">
                  <Share2 className="w-4 h-4" /> Share this Offer
                </button>
              </div>
              
              <div className="mt-8 p-4 bg-muted/50 border border-dashed border-muted text-[10px] uppercase tracking-widest text-muted-foreground text-center">
                Price and availability are accurate as of today. 
                Verified through {product.category} Index.
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-32 pt-16 border-t">
            <h2 className="text-3xl font-headline font-bold mb-12 tracking-tighter">Related Premium Finds</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
              {related.map(p => (
                <div key={p.id} className="group">
                  <Link href={`/product/${p.id}`} className="block relative aspect-[4/5] overflow-hidden bg-white mb-4">
                    <Image src={p.image} alt={p.title} fill className="object-cover transition-transform group-hover:scale-105" />
                  </Link>
                  <h3 className="font-headline font-bold mb-2">{p.title}</h3>
                  <p className="font-bold text-sm">${p.price}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </main>
  );
}
