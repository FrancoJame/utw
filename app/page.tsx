"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AttractionShowcase } from "@/components/attraction-showcase"
import { HospitalitySection } from "@/components/hospitality-section"
import { LocationSection } from "@/components/location-section"
import { Footer } from "@/components/footer"
import { attractions, getAttractionById } from "@/lib/attractions-data"

export default function HomePage() {
  const [currentAttractionId, setCurrentAttractionId] = useState(attractions[0].id)
  
  const currentAttraction = getAttractionById(currentAttractionId) || attractions[0]

  const handleAttractionChange = (id: string) => {
    setCurrentAttractionId(id)
  }

  return (
    <main className="min-h-screen">
      <Navigation 
        onAttractionChange={handleAttractionChange}
        currentAttraction={currentAttractionId}
      />
      <HeroSection 
        heroImage={currentAttraction.heroImage}
        title={
          <>
            Discover <span className="text-secondary">{currentAttraction.name}</span>
          </>
        }
        subtitle={currentAttraction.tagline + ". Experience the magic of untouched wilderness and immerse yourself in Uganda's natural wonders."}
      />
      <AttractionShowcase attraction={currentAttraction} />
      <HospitalitySection />
      <LocationSection attraction={currentAttraction} />
      <Footer />
    </main>
  )
}
