import { DropdownMenuAvatar } from "@/components/Account";
import { Button } from "@/components/ui/button";
import Image from "next/image";

// Sample artwork data for the masonry grid
const trendingArtworks = [
  {
    id: 1,
    title: "Ethereal Motion I",
    artist: "Marina Volkov",
    price: 4200,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80",
    height: 400,
  },
  {
    id: 2,
    title: "Urban Decay",
    artist: "James Chen",
    price: 3800,
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80",
    height: 300,
  },
  {
    id: 3,
    title: "Silent Witness",
    artist: "Elena Kowalski",
    price: 5600,
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=600&q=80",
    height: 450,
  },
  {
    id: 4,
    title: "Fragments of Time",
    artist: "Theo Barnes",
    price: 2900,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
    height: 350,
  },
  {
    id: 5,
    title: "Nocturne in Blue",
    artist: "Sofia Andersson",
    price: 7400,
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&q=80",
    height: 500,
  },
  {
    id: 6,
    title: "Industrial Reverie",
    artist: "Marcus Webb",
    price: 3100,
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&q=80",
    height: 280,
  },
  {
    id: 7,
    title: "Dissolution",
    artist: "Yuki Tanaka",
    price: 4800,
    image: "https://images.unsplash.com/photo-1482160549825-59d1b23cb208?w=600&q=80",
    height: 420,
  },
  {
    id: 8,
    title: "Emergence",
    artist: "Clara Dubois",
    price: 6200,
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600&q=80",
    height: 380,
  },
  {
    id: 9,
    title: "Static Memory",
    artist: "David Park",
    price: 4500,
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&q=80",
    height: 320,
  },
  {
    id: 10,
    title: "Void Structure",
    artist: "Anna Petrova",
    price: 8100,
    image: "https://images.unsplash.com/photo-1551913902-c92207136625?w=600&q=80",
    height: 460,
  },
  {
    id: 11,
    title: "Resonance",
    artist: "Oliver Stone",
    price: 3900,
    image: "https://images.unsplash.com/photo-1507643179773-3e975d7ac515?w=600&q=80",
    height: 340,
  },
  {
    id: 12,
    title: "Threshold",
    artist: "Lea Martin",
    price: 5500,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    height: 400,
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-sm">
        <div className="px-[8vw] py-4 flex items-center justify-between">
          <div>
            <h1 className="font-heading font-black text-xl uppercase tracking-tighter">
              Atelier
            </h1>
          </div>
          <nav>
            <ul className="flex items-center gap-8">
              <li>
                <a
                  href="#"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Auctions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Artists
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Socials
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="rounded-none border-white/20 bg-transparent text-white hover:bg-white hover:text-black transition-colors duration-200"
            >
              Connect
            </Button>
            <DropdownMenuAvatar />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-[8vw] py-24 border-b border-white/10">
        <div className="max-w-4xl">
          <h2 className="font-heading font-black text-5xl md:text-7xl uppercase tracking-tighter leading-none mb-6">
            Curated
            <br />
            Fine Art
          </h2>
          <p className="text-lg text-neutral-400 max-w-xl leading-relaxed">
            A discerning marketplace for exceptional contemporary works.
            Discover pieces that define spaces and inspire generations.
          </p>
          <div className="flex gap-4 mt-10">
            <Button className="rounded-none bg-white text-black hover:bg-neutral-200 px-8 py-6 text-sm font-medium uppercase tracking-wide">
              Explore Collection
            </Button>
            <Button
              variant="outline"
              className="rounded-none border-white/20 bg-transparent text-white hover:bg-white hover:text-black px-8 py-6 text-sm font-medium uppercase tracking-wide transition-colors duration-200"
            >
              Submit Artwork
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-[8vw] py-12 border-b border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="font-heading font-black text-4xl uppercase tracking-tighter">2,847</p>
            <p className="text-sm text-neutral-400 mt-1">Artworks</p>
          </div>
          <div>
            <p className="font-heading font-black text-4xl uppercase tracking-tighter">412</p>
            <p className="text-sm text-neutral-400 mt-1">Artists</p>
          </div>
          <div>
            <p className="font-heading font-black text-4xl uppercase tracking-tighter">$12.4M</p>
            <p className="text-sm text-neutral-400 mt-1">Total Volume</p>
          </div>
          <div>
            <p className="font-heading font-black text-4xl uppercase tracking-tighter">89</p>
            <p className="text-sm text-neutral-400 mt-1">Countries</p>
          </div>
        </div>
      </section>

      {/* Trending Artworks - Masonry Grid */}
      <section className="px-[8vw] py-16">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-widest mb-2">
              Featured
            </p>
            <h3 className="font-heading font-black text-3xl uppercase tracking-tighter">
              Trending Artworks
            </h3>
          </div>
          <a
            href="#"
            className="text-sm text-neutral-400 hover:text-white transition-colors duration-200 flex items-center gap-2"
          >
            View All
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* CSS Columns Masonry Layout */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {trendingArtworks.map((artwork) => (
            <article
              key={artwork.id}
              className="break-inside-avoid group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={artwork.image}
                  alt={artwork.title}
                  width={600}
                  height={artwork.height}
                  className="w-full h-auto object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Button className="w-full rounded-none bg-white text-black hover:bg-neutral-200 text-xs uppercase tracking-wide">
                    View Details
                  </Button>
                </div>
              </div>
              <div className="pt-3 pb-1">
                <h4 className="font-heading font-bold text-sm uppercase tracking-tight group-hover:text-neutral-300 transition-colors">
                  {artwork.title}
                </h4>
                <p className="text-xs text-neutral-500 mt-1">{artwork.artist}</p>
                <p className="font-heading font-bold text-sm mt-2">
                  ${artwork.price.toLocaleString()}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Artists Section */}
      <section className="px-[8vw] py-16 border-t border-white/10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-widest mb-2">
              Spotlight
            </p>
            <h3 className="font-heading font-black text-3xl uppercase tracking-tighter">
              Featured Artists
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Marina Volkov",
              specialty: "Abstract Expressionism",
              works: 47,
              image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
            },
            {
              name: "James Chen",
              specialty: "Contemporary Sculpture",
              works: 23,
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
            },
            {
              name: "Elena Kowalski",
              specialty: "Digital Mixed Media",
              works: 62,
              image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
            },
          ].map((artist, index) => (
            <article
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  width={400}
                  height={500}
                  className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="font-heading font-bold text-lg uppercase tracking-tight">
                    {artist.name}
                  </h4>
                  <p className="text-sm text-neutral-400 mt-1">{artist.specialty}</p>
                  <p className="text-xs text-neutral-500 mt-2">{artist.works} Works</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-[8vw] py-24 border-t border-white/10">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-heading font-black text-3xl uppercase tracking-tighter mb-4">
            Stay Informed
          </h3>
          <p className="text-neutral-400 mb-8">
            Receive updates on new acquisitions, exclusive auctions, and artist spotlights.
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
            />
            <Button className="rounded-none bg-white text-black hover:bg-neutral-200 px-6 uppercase text-sm tracking-wide">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-[8vw] py-12 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h5 className="font-heading font-bold text-xs uppercase tracking-tight mb-4">
              Marketplace
            </h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Browse Art
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Auctions
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-heading font-bold text-xs uppercase tracking-tight mb-4">
              Artists
            </h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Submit Work
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Artist Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-heading font-bold text-xs uppercase tracking-tight mb-4">
              Company
            </h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-heading font-bold text-xs uppercase tracking-tight mb-4">
              Legal
            </h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs text-neutral-500">
            © 2024 Atelier. All rights reserved.
          </p>
          <p className="text-xs text-neutral-500">
            Designed with precision.
          </p>
        </div>
      </footer>
    </div>
  );
}
