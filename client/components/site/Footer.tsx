// 1. Import the icons from lucide-react
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h3 className="font-display text-xl font-semibold">Clement</h3>
          <p className="max-w-sm mt-2 text-sm text-muted-foreground">
            Modern Indian restaurant serving vibrant flavors and a stylish dining experience.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Contact</h4>
          {/* 2. Make phone and email clickable */}
          <ul className="mt-3 space-y-1 text-sm">
            <li>Sahastradhara road, near Shani Mandir, Dehradun, UK, IN</li>
            <li>
              <a href="tel:+919873312273" className="hover:text-primary">+91 9873312273</a>
            </li>
            <li>
              <a href="mailto:clement@gmail.com" className="hover:text-primary">clement@gmail.com</a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Follow</h4>
          {/* 3. Use icons and add your real social media links */}
          <div className="mt-3 flex gap-4 text-sm">
            <a href="https://instagram.com/your-profile" aria-label="Instagram" className="text-pink-600 hover:text-pink-700">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://facebook.com/your-profile" aria-label="Facebook" className="text-blue-600 hover:text-blue-700">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://twitter.com/your-profile" aria-label="Twitter" className="text-sky-500 hover:text-sky-600">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Clement. All rights reserved.
      </div>
    </footer>
  );
}