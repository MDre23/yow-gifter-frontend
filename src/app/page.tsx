import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import ProductGrid from '@/components/home/ProductGrid';
import HowItWorks from '@/components/home/HowItWorks';
import Manifesto from '@/components/home/Manifesto';
import CTA from '@/components/home/CTA';

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col bg-white text-slate-900 font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <ProductGrid />
        <HowItWorks />
        <Manifesto />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}