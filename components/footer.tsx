import Link from "next/link"
import { MapPin, Mail, Phone, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-secondary flex items-center justify-center">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold">
                  Explore Uganda
                </span>
                <span className="text-[10px] sm:text-xs text-primary-foreground/70 -mt-1">
                  Pearl of Africa
                </span>
              </div>
            </Link>
            <p className="text-sm sm:text-base text-primary-foreground/80 leading-relaxed">
              Your gateway to Uganda&apos;s most breathtaking destinations.
              Discover wildlife, culture, and adventure in the heart of Africa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link
                  href="#home"
                  className="text-sm sm:text-base text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#attractions"
                  className="text-sm sm:text-base text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Attractions
                </Link>
              </li>
              <li>
                <Link
                  href="#hospitality"
                  className="text-sm sm:text-base text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Hotels & Dining
                </Link>
              </li>
              <li>
                <Link
                  href="#location"
                  className="text-sm sm:text-base text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contact Us</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-center gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                <span className="text-sm sm:text-base text-primary-foreground/80">
                  Kampala, Uganda
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                <a
                  href="tel:+256700000000"
                  className="text-sm sm:text-base text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  +256 700 000 000
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                <a
                  href="mailto:info@exploreuganda.com"
                  className="text-sm sm:text-base text-primary-foreground/80 hover:text-secondary transition-colors break-all"
                >
                  info@exploreuganda.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Follow Us</h4>
            <div className="flex gap-3 sm:gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 text-center text-primary-foreground/60 text-xs sm:text-sm">
          <p>
            &copy; {new Date().getFullYear()} Explore Uganda. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
