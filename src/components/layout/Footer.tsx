
import Link from 'next/link';
import { Facebook, Twitter, Instagram, ArrowRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-lg font-headline font-bold mb-6">ClickBoost Vault</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              A meticulously curated selection of the finest product deals across technology, home, and lifestyle. Professional curation for the discerning buyer.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-muted hover:bg-primary transition-colors rounded-sm">
                <Twitter className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 bg-muted hover:bg-primary transition-colors rounded-sm">
                <Instagram className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Categories</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/categories/tech" className="hover:text-foreground transition-colors">Technology</Link></li>
              <li><Link href="/categories/home" className="hover:text-foreground transition-colors">Home & Living</Link></li>
              <li><Link href="/categories/fashion" className="hover:text-foreground transition-colors">Premium Fashion</Link></li>
              <li><Link href="/categories/health" className="hover:text-foreground transition-colors">Health & Wellness</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">About Curation</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Receive weekly premium deal updates.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-muted border-none py-3 px-4 text-sm focus:ring-1 focus:ring-primary outline-none"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-primary">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            ClickBoost Vault is a participant in the Amazon Associates Program and other affiliate programs. 
            We may earn a commission from qualifying purchases made via links on this site at no extra cost to you.
          </p>
          <p className="text-xs text-muted-foreground text-center mt-4">
            &copy; {currentYear} ClickBoost Vault. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
