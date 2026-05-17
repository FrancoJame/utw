"use client"

import { useState, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  MapPin,
  Navigation,
  Clock,
  Car,
  Plane,
  Search,
  ExternalLink,
} from "lucide-react"
import { Attraction } from "@/lib/attractions-data"

interface LocationSectionProps {
  attraction: Attraction
}

interface RouteInfo {
  distance: string
  duration: string
  origin: string
}

export function LocationSection({ attraction }: LocationSectionProps) {
  const [origin, setOrigin] = useState("")
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const calculateRoute = useCallback(async () => {
    if (!origin.trim()) return

    setIsCalculating(true)

    try {
      // Simulated route calculation
      await new Promise((resolve) => setTimeout(resolve, 1000))

      let distance = attraction.airportDistance
      let duration = attraction.driveTime

      if (origin.toLowerCase().includes("kampala")) {
        distance = "Variable"
        duration = attraction.driveTime
      } else if (origin.toLowerCase().includes("entebbe")) {
        distance = attraction.airportDistance
        duration = attraction.driveTime
      }

      setRouteInfo({
        distance,
        duration,
        origin: origin,
      })
    } catch (error) {
      console.error("Route calculation error:", error)
    } finally {
      setIsCalculating(false)
    }
  }, [origin, attraction])

  const openInGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${attraction.coordinates.lat},${attraction.coordinates.lng}&travelmode=driving`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="location" className="py-12 sm:py-16 md:py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Getting There
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance px-2">
            Location & Directions
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
            Plan your journey to {attraction.name} with our interactive route
            calculator.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Map Section */}
          <Card className="bg-card border-border overflow-hidden">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-muted">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127669.42!2d${attraction.coordinates.lng}!3d${attraction.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${attraction.coordinates.lat},${attraction.coordinates.lng}!5e0!3m2!1sen!2sug!4v1234567890`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing ${attraction.name} location`}
                className="absolute inset-0"
              />
            </div>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-1 flex-shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground text-sm sm:text-base">
                    {attraction.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {attraction.location}, Uganda
                  </p>
                </div>
              </div>
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm"
                onClick={openInGoogleMaps}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Google Maps
              </Button>
            </CardContent>
          </Card>

          {/* Route Calculator */}
          <div className="space-y-4 sm:space-y-6">
            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Card className="bg-card border-border">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-muted-foreground">
                        Nearest Airport
                      </p>
                      <p className="font-semibold text-foreground text-xs sm:text-sm truncate">
                        {attraction.nearestAirport}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Car className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-muted-foreground">
                        From Airport
                      </p>
                      <p className="font-semibold text-foreground text-xs sm:text-sm truncate">
                        {attraction.driveTime}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Route Calculator Form */}
            <Card className="bg-card border-border">
              <CardContent className="p-4 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
                  <Navigation className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Calculate Your Route
                </h3>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="origin"
                      className="block text-xs sm:text-sm font-medium text-foreground mb-2"
                    >
                      Your Starting Location
                    </label>
                    <div className="flex gap-2">
                      <Input
                        id="origin"
                        type="text"
                        placeholder="e.g., Kampala, Entebbe Airport"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && calculateRoute()}
                        className="flex-1 text-sm"
                      />
                      <Button
                        onClick={calculateRoute}
                        disabled={isCalculating || !origin.trim()}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 sm:px-4"
                      >
                        {isCalculating ? (
                          <span className="animate-pulse">...</span>
                        ) : (
                          <Search className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Route Results */}
                  {routeInfo && (
                    <div className="p-3 sm:p-4 bg-muted rounded-lg border border-border">
                      <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                        Route from{" "}
                        <span className="font-medium text-foreground">
                          {routeInfo.origin}
                        </span>
                      </p>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Car className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-[10px] sm:text-xs text-muted-foreground">
                              Distance
                            </p>
                            <p className="font-bold text-foreground text-sm sm:text-base">
                              {routeInfo.distance}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-secondary/30 flex items-center justify-center flex-shrink-0">
                            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-[10px] sm:text-xs text-muted-foreground">
                              Drive Time
                            </p>
                            <p className="font-bold text-foreground text-sm sm:text-base">
                              {routeInfo.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-sm"
                        onClick={() => {
                          const url = `https://www.google.com/maps/dir/${encodeURIComponent(routeInfo.origin)}/${attraction.coordinates.lat},${attraction.coordinates.lng}`
                          window.open(url, "_blank", "noopener,noreferrer")
                        }}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Get Directions
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Travel Tips */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 sm:p-6">
                <h4 className="font-semibold text-foreground mb-3 text-sm sm:text-base">
                  Travel Tips
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    A 4x4 vehicle is recommended for the journey
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Road conditions can be challenging during rainy season
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Consider hiring a local driver for the best experience
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Charter flights available to nearby airstrips
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
