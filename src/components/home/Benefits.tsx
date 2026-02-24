
import { ShieldCheck, Zap, RefreshCw, Award } from 'lucide-react';

export function Benefits() {
  const items = [
    { 
      icon: <ShieldCheck className="w-8 h-8" />, 
      title: "Vetted Deals", 
      desc: "Every product is manually reviewed for quality and real value." 
    },
    { 
      icon: <Zap className="w-8 h-8" />, 
      title: "Daily Updates", 
      desc: "Our algorithms and curators refresh prices multiple times a day." 
    },
    { 
      icon: <Award className="w-8 h-8" />, 
      title: "Premium Only", 
      desc: "We focus on high-tier brands and long-lasting products." 
    },
    { 
      icon: <RefreshCw className="w-8 h-8" />, 
      title: "Affiliate Ethics", 
      desc: "Transparent curation. Commissions never influence our picks." 
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col items-start text-left">
              <div className="mb-6 p-4 bg-muted text-secondary">
                {item.icon}
              </div>
              <h3 className="text-lg font-headline font-bold mb-4 uppercase tracking-tighter">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
