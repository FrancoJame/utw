"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, MapPin, ChevronDown, Mountain, Landmark, Trees, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { attractions, regions, categories } from "@/lib/attractions-data"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#hospitality", label: "Hotels & Dining" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
]

const categoryIcons = {
  "national-park": Trees,
  "cultural": Landmark,
  "physical-feature": Mountain,
  "adventure": Compass,
}

interface NavigationProps {
  onAttractionChange?: (id: string) => void
  currentAttraction?: string
}

export function Navigation({ onAttractionChange, currentAttraction }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [attractionsOpen, setAttractionsOpen] = useState(false)
  const [mobileAttractionsOpen, setMobileAttractionsOpen] = useState(false)
  const [activeRegion, setActiveRegion] = useState<string>("all")
  const [activeCategory, setActiveCategory] = useState<string>("all")
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAttractionsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Filter attractions based on region and category
  const filteredAttractions = attractions.filter((a) => {
    const regionMatch = activeRegion === "all" || a.region === activeRegion
    const categoryMatch = activeCategory === "all" || a.category === activeCategory
    return regionMatch && categoryMatch
  })

  const handleAttractionClick = (id: string) => {
    onAttractionChange?.(id)
    setAttractionsOpen(false)
    setMobileAttractionsOpen(false)
    setIsOpen(false)
    // Scroll to attractions section
    document.getElementById("attractions")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <nav className="container mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-xl font-bold text-foreground">
                Explore Uganda
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground -mt-1 hidden xs:block">
                Pearl of Africa
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-8">
            <li>
              <Link
                href="#home"
                className="text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                Home
              </Link>
            </li>
            
            {/* Attractions Mega Menu */}
            <li className="relative" ref={dropdownRef}>
              <button
                onClick={() => setAttractionsOpen(!attractionsOpen)}
                className="flex items-center gap-1 text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors font-medium"
                aria-expanded={attractionsOpen}
                aria-haspopup="true"
              >
                Attractions
                <ChevronDown className={`w-4 h-4 transition-transform ${attractionsOpen ? "rotate-180" : ""}`} />
              </button>
              
              {attractionsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50">
                  {/* Filter Tabs */}
                  <div className="p-4 border-b border-border bg-muted/30">
                    <div className="flex flex-col gap-3">
                      {/* Region Filter */}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Filter by Region
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setActiveRegion("all")}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                              activeRegion === "all"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted hover:bg-muted/80 text-muted-foreground"
                            }`}
                          >
                            All Regions
                          </button>
                          {regions.map((region) => (
                            <button
                              key={region}
                              onClick={() => setActiveRegion(region)}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                activeRegion === region
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
                              }`}
                            >
                              {region}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Category Filter */}
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                          Filter by Type
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setActiveCategory("all")}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                              activeCategory === "all"
                                ? "bg-secondary text-secondary-foreground"
                                : "bg-muted hover:bg-muted/80 text-muted-foreground"
                            }`}
                          >
                            All Types
                          </button>
                          {categories.map((cat) => {
                            const Icon = categoryIcons[cat.id as keyof typeof categoryIcons]
                            return (
                              <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                  activeCategory === cat.id
                                    ? "bg-secondary text-secondary-foreground"
                                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                                {cat.name}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Attractions Grid */}
                  <div className="p-4 max-h-[50vh] overflow-y-auto">
                    <p className="text-xs text-muted-foreground mb-3">
                      Showing {filteredAttractions.length} attraction{filteredAttractions.length !== 1 ? "s" : ""}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {filteredAttractions.map((attraction) => {
                        const Icon = categoryIcons[attraction.category as keyof typeof categoryIcons]
                        return (
                          <button
                            key={attraction.id}
                            onClick={() => handleAttractionClick(attraction.id)}
                            className={`flex items-center gap-3 p-3 rounded-lg transition-colors text-left ${
                              currentAttraction === attraction.id
                                ? "bg-primary/10 ring-1 ring-primary"
                                : "hover:bg-muted"
                            }`}
                          >
                            <div className="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={attraction.heroImage}
                                alt={attraction.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-foreground text-sm truncate">
                                {attraction.name}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs text-muted-foreground truncate">
                                  {attraction.region}
                                </span>
                                <Icon className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    
                    {filteredAttractions.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>No attractions found with the selected filters.</p>
                        <button
                          onClick={() => {
                            setActiveRegion("all")
                            setActiveCategory("all")
                          }}
                          className="text-primary hover:underline mt-2 text-sm"
                        >
                          Clear filters
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </li>

            {navLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm xl:text-base text-muted-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Button className="hidden lg:flex bg-primary hover:bg-primary/90 text-primary-foreground text-sm xl:text-base">
            Plan Your Trip
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-card border-b border-border shadow-lg max-h-[85vh] overflow-y-auto">
            <ul className="flex flex-col py-2">
              <li>
                <Link
                  href="#home"
                  className="block px-4 py-3 text-foreground hover:bg-muted transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
              </li>
              
              {/* Mobile Attractions Dropdown */}
              <li>
                <button
                  onClick={() => setMobileAttractionsOpen(!mobileAttractionsOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-foreground hover:bg-muted transition-colors"
                  aria-expanded={mobileAttractionsOpen}
                >
                  <span>Attractions</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileAttractionsOpen ? "rotate-180" : ""}`} />
                </button>
                
                {mobileAttractionsOpen && (
                  <div className="bg-muted/30">
                    {/* Mobile Filters */}
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                        Filter by Region
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <button
                          onClick={() => setActiveRegion("all")}
                          className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                            activeRegion === "all"
                              ? "bg-primary text-primary-foreground"
                              : "bg-background text-muted-foreground"
                          }`}
                        >
                          All
                        </button>
                        {regions.map((region) => (
                          <button
                            key={region}
                            onClick={() => setActiveRegion(region)}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                              activeRegion === region
                                ? "bg-primary text-primary-foreground"
                                : "bg-background text-muted-foreground"
                            }`}
                          >
                            {region}
                          </button>
                        ))}
                      </div>
                      
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                        Filter by Type
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setActiveCategory("all")}
                          className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                            activeCategory === "all"
                              ? "bg-secondary text-secondary-foreground"
                              : "bg-background text-muted-foreground"
                          }`}
                        >
                          All
                        </button>
                        {categories.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                              activeCategory === cat.id
                                ? "bg-secondary text-secondary-foreground"
                                : "bg-background text-muted-foreground"
                            }`}
                          >
                            {cat.name.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Mobile Attractions List */}
                    <div className="max-h-[40vh] overflow-y-auto">
                      <p className="px-4 py-2 text-xs text-muted-foreground border-b border-border">
                        {filteredAttractions.length} attraction{filteredAttractions.length !== 1 ? "s" : ""}
                      </p>
                      {filteredAttractions.map((attraction) => (
                        <button
                          key={attraction.id}
                          onClick={() => handleAttractionClick(attraction.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 transition-colors text-left border-b border-border/50 ${
                            currentAttraction === attraction.id
                              ? "bg-primary/10"
                              : "hover:bg-muted"
                          }`}
                        >
                          <div className="relative w-14 h-10 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={attraction.heroImage}
                              alt={attraction.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground text-sm truncate">
                              {attraction.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {attraction.region} Region
                            </p>
                          </div>
                        </button>
                      ))}
                      
                      {filteredAttractions.length === 0 && (
                        <div className="text-center py-6 px-4 text-muted-foreground text-sm">
                          <p>No attractions found.</p>
                          <button
                            onClick={() => {
                              setActiveRegion("all")
                              setActiveCategory("all")
                            }}
                            className="text-primary hover:underline mt-1"
                          >
                            Clear filters
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </li>

              {navLinks.slice(1).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-4 py-3 text-foreground hover:bg-muted transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="px-4 pt-2 pb-4">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Plan Your Trip
                </Button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
