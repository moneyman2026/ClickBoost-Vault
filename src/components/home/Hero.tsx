
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');

  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        {heroImg && (
          <Image 
            src={heroImg.imageUrl} 
            alt={heroImg.description} 
            fill 
            className="object-cover opacity-20"
            priority
            data-ai-hint={heroImg.imageHint}
          />
        )}
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs uppercase tracking-[0.3em] font-bold text-secondary mb-6"
          >
            Premium Curation 2026
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-headline font-bold leading-tight mb-8 tracking-tighter"
          >
            Elite Offers. <br />
            <span className="text-secondary/60">Updated Daily.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl"
          >
            Discover hand-picked premium product deals with significant savings. Every link is verified for quality and availability.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Button size="lg" className="h-14 px-10 text-base uppercase tracking-widest rounded-none group">
              View All Deals
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 border-l border-t opacity-10 hidden md:block"></div>
    </section>
  );
}
