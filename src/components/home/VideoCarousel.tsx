
"use client";

import { motion } from 'framer-motion';

export function VideoCarousel() {
  const videos = [
    { id: '1', title: 'Ultimate Tech Setup 2026', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: '2', title: 'Top 5 Gadgets This Week', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ];

  return (
    <section id="videos" className="py-24 bg-black text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-primary mb-4">Visual Reviews</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter">Deals in Motion</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((vid, idx) => (
            <motion.div 
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group"
            >
              <div className="aspect-video relative bg-zinc-900 border border-zinc-800">
                <iframe 
                  className="w-full h-full"
                  src={vid.url}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="mt-4 text-xl font-headline font-medium group-hover:text-primary transition-colors">
                {vid.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
