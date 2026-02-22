import { Home, Shield, Sparkles, Building2, Trees, Droplets, Target } from "lucide-react";

export const siteConfig = {
  company: {
    name: "Cedar Park Pest Control",
    shortName: "Cedar Park Pest",
    phone: "(512) 213-6436",
    email: "dallion.james@ironchess-seo.com",
    address: "Cedar Park, Texas",
    city: "Cedar Park",
    yearFounded: "1997",
    logoUrl: "https://lirp.cdn-website.com/6dbc5882/dms3rep/multi/opt/cedar-park-pest-control-logo-15312034-307w.png",
  },
  theme: {
    // Cedar-inspired theme: Deep Emerald and Wood Bark
    primary: "155 45% 30%",     // Emerald Forest Green
    accent: "30 35% 45%",       // Cedar Wood Brown
    background: "0 0% 100%",
    foreground: "240 10% 4%",
  },
  hero: {
    badge: "100% Guaranteed Results",
    headline: "Reliable Pest Control in Cedar Park",
    subheadline: "Pet-friendly pest and mosquito control treatments residents trust. Don't let pests destroy your property.",
    ctaText: "Get a FREE Estimate",
    image: "https://www.cedarparktxpest.com/images/pest-control.jpg",
  },
  services: [
    {
      id: "residential",
      title: "Residential Pest Control",
      description: "Home pest control treatment plans guaranteed to keep you pest free year round.",
      icon: Home,
    },
    {
      id: "commercial",
      title: "Commercial Pest Control",
      description: "Year round treatment plans to ensure you never have a cockroach join your business meetings.",
      icon: Building2,
    },
    {
      id: "mosquito",
      title: "Mosquito Control",
      description: "Reliable mosquito control services to keep your yard free from stinging insects.",
      icon: Droplets,
    },
  ],  about: {
    sectionTitle: "About Us",
    headline: "Protecting Homes & Businesses",
    description:
      "We are committed to providing top-tier pest management for families and businesses. Our integrated approach ensures complete eradication while remaining safe for kids, pets, and the environment. We pride ourselves on reliability, transparent pricing, and lasting results.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745a872e?auto=format&fit=crop&q=80",
  },
  blog: {
    sectionTitle: "Pest Control Tips & News",
    articles: [
      {
        id: "1",
        title: "How to Keep Mosquitoes Away This Summer",
        excerpt:
          "Simple steps you can take around your yard to eliminate standing water and reduce mosquito populations.",
        date: "May 15, 2026",
        image: "https://images.unsplash.com/photo-1518563233816-5636b04f2168?auto=format&fit=crop&q=80",
      },
      {
        id: "2",
        title: "Signs You Might Have a Termite Problem",
        excerpt:
          "Don't let termites destroy your home. Learn the early warning signs to look out for.",
        date: "April 02, 2026",
        image: "https://images.unsplash.com/photo-1615555416049-d045d4a9ef3c?auto=format&fit=crop&q=80",
      },
      {
        id: "3",
        title: "Organic Pest Control vs. Traditional",
        excerpt:
          "Wondering if organic pest control is right for your family? We break down the pros and cons.",
        date: "March 20, 2026",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80",
      },
    ],
  },
  faqs: [
    {
      q: "Is your pest treatment safe for kids and pets?",
      a: "Absolutely. We use EPA-approved, family-friendly products that are tough on pests but gentle around children, pets, and your garden. Our technicians will walk you through every product we use before treatment begins.",
    },
    {
      q: "How does your 100% money-back guarantee work?",
      a: "If pests return between scheduled treatments, we'll come back and re-treat at no extra charge. If you're still not satisfied, we'll refund your last service payment—no questions asked.",
    },
    {
      q: "How quickly can you get to my home?",
      a: "We offer same-day service for emergencies and typically schedule routine inspections within 24–48 hours. We serve the greater metro area and surrounding suburbs.",
    },
    {
      q: "What pests are most common in this area?",
      a: "Homeowners most frequently deal with fire ants, roaches, scorpions, mosquitoes, termites, and rodents. Our treatment plans are specifically designed for local pest pressure.",
    },
    {
      q: "Do I need to leave my house during treatment?",
      a: "For most treatments, no. Our eco-friendly products allow you to stay home comfortably. For specific services like termite fumigation, we'll let you know in advance if any preparation is needed.",
    },
    {
      q: "How often should I schedule pest control service?",
      a: "We recommend quarterly treatments for year-round protection. However, we'll customize a plan based on your property, pest history, and budget during your free inspection.",
    },
  ],
  reviews: {
    averageRating: 5.0,
    totalReviews: 37,
    testimonials: [
      {
        id: 1,
        author: "Cedar Park Resident",
        rating: 5,
        text: "Cedar Park Pest Control provided excellent, pet-friendly service. They were professional and the results were 100% guaranteed as promised.",
      },
      {
        id: 2,
        author: "Local Homeowner",
        rating: 5,
        text: "The best pest control in Cedar Park! They handled our mosquito problem so we can finally enjoy our backyard again.",
      },
      {
        id: 3,
        author: "Business Owner",
        rating: 5,
        text: "We use their commercial services and they have been reliable and thorough. Highly recommended for any local business.",
      }
    ]
  },
  team: [], // Using fallback since no specific team data is available
  guarantees: [
    {
      title: "100% Guaranteed",
      description: "We guarantee to keep you pest free year after year with no hassle.",
      icon: Shield,
    },
    {
      title: "Professional Service",
      description: "All of our technicians are certified to exterminate your pest problems.",
      icon: Target,
    },
    {
      title: "Pet-Friendly",
      description: "We use treatments that are safe for homes with kids and pets.",
      icon: Sparkles,
    },
  ]
};
