import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, MapPin, Calendar, Users, Sparkles } from "lucide-react"
import { Attraction } from "@/lib/attractions-data"

interface AttractionShowcaseProps {
  attraction: Attraction
}

export function AttractionShowcase({ attraction }: AttractionShowcaseProps) {
  return (
    <section id="attractions" className="py-12 sm:py-16 md:py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Featured Attraction
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance px-2">
            {attraction.name}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {attraction.tagline}
          </p>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12">
          <Card className="bg-card border-border">
            <CardContent className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-muted-foreground">Location</p>
                <p className="font-semibold text-foreground text-sm sm:text-base truncate">
                  {attraction.location}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/30 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-muted-foreground">Best Time</p>
                <p className="font-semibold text-foreground text-sm sm:text-base truncate">
                  {attraction.bestTime}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-muted-foreground">Group Size</p>
                <p className="font-semibold text-foreground text-sm sm:text-base truncate">
                  {attraction.groupSize}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-8 sm:mb-12">
          {attraction.highlights.map((highlight) => (
            <span
              key={highlight}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 bg-card border border-border rounded-full text-xs sm:text-sm font-medium text-foreground"
            >
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
              {highlight}
            </span>
          ))}
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {attraction.images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] rounded-lg sm:rounded-xl overflow-hidden shadow-lg group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Content Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          {/* Historical Background */}
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-10 sm:h-12 bg-primary rounded-full" />
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                Historical Background
              </h3>
            </div>
            <div className="prose prose-sm sm:prose-base md:prose-lg text-muted-foreground leading-relaxed">
              {attraction.historicalBackground
                .split("\n\n")
                .map((paragraph, index) => (
                  <p key={index} className="mb-3 sm:mb-4 text-sm sm:text-base">
                    {paragraph}
                  </p>
                ))}
            </div>
          </div>

          {/* Charming Story */}
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-10 sm:h-12 bg-secondary rounded-full" />
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                The Charming Story
              </h3>
            </div>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-5 sm:p-6 md:p-8">
                <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-primary/40 mb-3 sm:mb-4" />
                <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 leading-relaxed italic">
                  {attraction.charmingStory
                    .split("\n\n")
                    .map((paragraph, index) => (
                      <p key={index} className="mb-3 sm:mb-4 text-sm sm:text-base">
                        {paragraph}
                      </p>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
