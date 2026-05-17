"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star, Bed, UtensilsCrossed, Building } from "lucide-react"

// Placeholder for database-driven content
const hospitalityData = [
  {
    id: "gorilla-safari-lodge",
    type: "lodge",
    name: "Gorilla Safari Lodge",
    image: "/images/hotel-1.jpg",
    location: "Near Bwindi National Park",
    distance: "5 km from park entrance",
    rating: 4.8,
    description:
      "Luxury eco-lodge with stunning views, private cottages, and direct access to gorilla trekking.",
    amenities: ["Spa", "Pool", "Restaurant", "WiFi"],
    bookingUrl: "#book-gorilla-safari-lodge",
    orderUrl: "#order-gorilla-safari-lodge",
  },
  {
    id: "forest-canopy-retreat",
    type: "hotel",
    name: "Forest Canopy Retreat",
    image: "/images/hotel-2.jpg",
    location: "Buhoma Village",
    distance: "3 km from park entrance",
    rating: 4.6,
    description:
      "Boutique treehouse accommodations immersed in nature with sustainable practices.",
    amenities: ["Restaurant", "Tours", "WiFi", "Bar"],
    bookingUrl: "#book-forest-canopy",
    orderUrl: "#order-forest-canopy",
  },
  {
    id: "savanna-grill-restaurant",
    type: "restaurant",
    name: "Savanna Grill & Lounge",
    image: "/images/restaurant-1.jpg",
    location: "Buhoma Trading Center",
    distance: "4 km from park entrance",
    rating: 4.7,
    description:
      "Fine dining featuring local Ugandan cuisine with international influences and panoramic views.",
    amenities: ["Local Cuisine", "Bar", "Live Music", "Outdoor Seating"],
    bookingUrl: "#reserve-savanna-grill",
    orderUrl: "#order-savanna-grill",
  },
]

const typeIcons = {
  lodge: Building,
  hotel: Bed,
  restaurant: UtensilsCrossed,
}

const typeLabels = {
  lodge: "Safari Lodge",
  hotel: "Boutique Hotel",
  restaurant: "Restaurant & Lounge",
}

interface BookingButtonsProps {
  type: string
  bookingUrl: string
  orderUrl: string
}

function BookingButtons({ type, bookingUrl, orderUrl }: BookingButtonsProps) {
  const handleBookRoom = async (url: string) => {
    try {
      window.open(url, "_blank", "noopener,noreferrer")
    } catch (error) {
      console.error("Booking error:", error)
    }
  }

  const handleOrderFood = async (url: string) => {
    try {
      window.open(url, "_blank", "noopener,noreferrer")
    } catch (error) {
      console.error("Order error:", error)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {type !== "restaurant" && (
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm"
          onClick={() => handleBookRoom(bookingUrl)}
        >
          <Bed className="w-4 h-4 mr-2" />
          Book Room Online
        </Button>
      )}
      <Button
        variant={type === "restaurant" ? "default" : "outline"}
        className={
          type === "restaurant"
            ? "w-full bg-accent hover:bg-accent/90 text-accent-foreground text-sm"
            : "w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground text-sm"
        }
        onClick={() => handleOrderFood(orderUrl)}
      >
        <UtensilsCrossed className="w-4 h-4 mr-2" />
        Order Food Online
      </Button>
    </div>
  )
}

export function HospitalitySection() {
  return (
    <section id="hospitality" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/20 text-accent rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Stay & Dine
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance px-2">
            Nearby Hotels, Lodges & Restaurants
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
            Experience world-class hospitality in the heart of Uganda&apos;s
            wilderness. Book your stay or order delicious local cuisine.
          </p>
        </div>

        {/* Hospitality Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {hospitalityData.map((item) => {
            const TypeIcon = typeIcons[item.type as keyof typeof typeIcons]
            const typeLabel = typeLabels[item.type as keyof typeof typeLabels]

            return (
              <Card
                key={item.id}
                className="bg-card border-border overflow-hidden group hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                    <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium text-foreground">
                      <TypeIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">{typeLabel}</span>
                      <span className="sm:hidden">{item.type}</span>
                    </span>
                  </div>
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary rounded-full text-xs sm:text-sm font-medium text-secondary-foreground">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                      {item.rating}
                    </span>
                  </div>
                </div>

                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-2">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2 sm:mb-3">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                    <span className="text-xs sm:text-sm truncate">{item.location}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
                    {item.distance}
                  </p>
                  <p className="text-sm text-foreground/80 mb-3 sm:mb-4 line-clamp-2">{item.description}</p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {item.amenities.slice(0, 4).map((amenity) => (
                      <span
                        key={amenity}
                        className="px-2 py-0.5 sm:py-1 bg-muted text-muted-foreground text-[10px] sm:text-xs rounded-md"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-4 sm:p-6 pt-0">
                  <BookingButtons
                    type={item.type}
                    bookingUrl={item.bookingUrl}
                    orderUrl={item.orderUrl}
                  />
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
