import Link from "next/link";
import ProductCard from '@/components/ui/ProductCard'; // Assure-toi que ce chemin est le bon
import { Product } from '@/types';

// On reçoit directement le tableau "products" du serveur
export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <section className="py-16 bg-slate-50/70 border-y border-slate-100" id="dons-disponibles">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl lg:text-3xl text-slate-900 font-semibold">Dons récents disponibles immédiatement</h2>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200/80">
            <p className="text-sm font-semibold text-slate-700">Aucun don publié pour le moment.</p>
            <p className="text-xs text-slate-500 mt-1">Soyez le premier à partager un objet utile gratuitement !</p>
            <Link href="/donner" className="inline-block mt-4 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xl transition-colors">
              Donner un objet
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}