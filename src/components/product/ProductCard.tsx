
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight } from 'lucide-react';
import { Product } from '@/lib/products';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          data-ai-hint="product image"
        />
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {discount > 0 && (
            <Badge variant="destructive" className="rounded-none uppercase tracking-tighter text-[10px] px-2">
              -{discount}% OFF
            </Badge>
          )}
          <Badge className="bg-white/90 text-black border-none rounded-none uppercase tracking-tighter text-[10px] px-2">
            {product.category}
          </Badge>
        </div>
        
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white w-12 h-12 flex items-center justify-center rounded-none shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
            <ArrowUpRight className="w-6 h-6" />
          </div>
        </div>
      </Link>

      <div className="mt-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] font-bold text-muted-foreground">{product.rating}</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">In Stock</span>
        </div>
        
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-headline font-bold mb-2 group-hover:underline underline-offset-4 decoration-1">
            {product.title}
          </h3>
        </Link>
        
        <div className="flex items-baseline gap-3">
          <span className="text-xl font-bold font-body">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        <a 
          href={product.affiliateUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-6 block w-full py-3 bg-secondary text-white text-center text-xs uppercase tracking-widest font-bold hover:bg-black transition-colors"
        >
          View on Shop
        </a>
      </div>
    </motion.div>
  );
}
