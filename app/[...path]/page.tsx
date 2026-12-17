import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Camera, MapPin, MessageCircle, Star } from "lucide-react";
import { Footer, Header } from "../../components/home";

const pages = {
  "service-repair": {
    title: "Bicycle servicing & repairs",
    description: "From quick flat-tire fixes to full bike overhauls, Quickgear offers straightforward bicycle servicing from Telok Blangah, Singapore. Walk-ins and meet-ups are by appointment, with a typical fast turnaround of around 1.5 hours.",
  },
  contact: {
    title: "Contact Quickgear",
    description: "Talk to our team about a repair, servicing package, upgrade or bike. We’ll help you choose the right option and confirm the details before you book.",
  },
  reviews: {
    title: "Rated 5.0 by local riders",
    description: "Quickgear has a 5.0 rating across Google and Carousell, with 27+ verified reviews from Singapore cyclists.",
  },
} as const;

type Props = { params: Promise<{ path: string[] }> };

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ path: [slug] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const page = pages[path.join("/") as keyof typeof pages];
  return page ? { title: `${page.title} | Quickgear Bicycle Services` } : {};
}

export default async function InfoPage({ params }: Props) {
  const { path } = await params;
  const page = pages[path.join("/") as keyof typeof pages];
  if (!page) notFound();

  return <>
    <Header />
    <main id="main" className="info-page">
      <div className="container info-content">
        <span className="eyebrow">QUICKGEAR BICYCLE SERVICES · SINGAPORE</span>
        <h1>{page.title}</h1><p>{page.description}</p>
        <div className="info-details"><span><MapPin size={18} /> Telok Blangah, Singapore</span><span><Star size={18} /> 5.0 · 27+ verified reviews</span><span><MessageCircle size={18} /> Islandwide doorstep service · $38 flat · Mon/Wed/Fri</span></div>
        <div className="info-actions"><a className="button primary" href="https://wa.me/6580256425?text=Hi%20Quickgear!%20I'd%20like%20to%20book%20a%20bike%20service." target="_blank" rel="noreferrer">Book via WhatsApp <MessageCircle size={17} /></a><Link className="button info-outline" href="/#services">View servicing packages <ArrowRight size={17} /></Link></div>
        {path[0] === "contact" && <div className="info-social"><a href="https://instagram.com/quickgearsg" target="_blank" rel="noreferrer"><Camera size={17} /> Instagram @quickgearsg</a><a href="https://www.carousell.sg/u/quickgear" target="_blank" rel="noreferrer">Carousell @quickgear <ArrowRight size={15} /></a></div>}
      </div>
    </main>
    <Footer />
  </>;
}
