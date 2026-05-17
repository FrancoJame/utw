import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

interface HeroSectionProps {
  heroImage?: string
  title?: React.ReactNode
  subtitle?: string
}

export function HeroSection({ 
  heroImage = "/images/hero-uganda.jpg",
  title,
  subtitle 
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Stunning Ugandan landscape"
          fill
          className="object-cover"
          priority
          quality={90}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-20">
        <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/90 text-secondary-foreground rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
          Welcome to the Pearl of Africa
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-card mb-4 sm:mb-6 max-w-4xl mx-auto text-balance leading-tight">
          {title || (
            <>
              Discover Uganda&apos;s Breathtaking
              <span className="text-secondary"> Tourist Attractions</span>
            </>
          )}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-card/90 max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
          {subtitle || "Experience the magic of untouched wilderness, encounter majestic mountain gorillas, and immerse yourself in vibrant cultures. Your adventure of a lifetime awaits."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 shadow-lg w-full sm:w-auto"
            asChild
          >
            <a href="#attractions">Start Exploring</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-card text-card hover:bg-card hover:text-foreground text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            asChild
          >
            <a href="#hospitality">Find Accommodation</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a
          href="#attractions"
          className="flex flex-col items-center text-card/80 hover:text-card transition-colors"
          aria-label="Scroll to attractions"
        >
          <span className="text-xs sm:text-sm mb-1 sm:mb-2">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>
      </div>
    </section>
  )
}
