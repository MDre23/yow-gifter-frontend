"use client";

export default function HomeSkeleton() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#FAFAFA] dark:bg-[#0B0E0D] overflow-hidden">
      {/* Header factice */}
      <div className="h-16 w-full border-b border-[#E5E7E6] dark:border-[#262F2B] bg-white dark:bg-[#141917] flex items-center px-4 sm:px-8">
        <div className="w-32 h-8 bg-gray-200 dark:bg-gray-800 rounded-md animate-pulse" />
      </div>

      <main className="flex-1">
        {/* Skeleton Hero */}
        <section className="relative bg-[#07241B] pt-24 pb-20 sm:pt-32 sm:pb-32">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              <div className="w-3/4 h-16 bg-gray-700/50 rounded-2xl animate-pulse" />
              <div className="w-1/2 h-12 bg-gray-700/50 rounded-2xl animate-pulse" />
              <div className="w-full h-6 bg-gray-700/30 rounded-xl animate-pulse" />
              <div className="flex gap-4 pt-4">
                <div className="w-40 h-14 bg-gray-700/50 rounded-xl animate-pulse" />
                <div className="w-40 h-14 bg-gray-700/50 rounded-xl animate-pulse" />
              </div>
            </div>
          </div>
        </section>

        {/* Skeleton Catégories */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="h-8 w-64 bg-gray-200 dark:bg-gray-800 rounded-md mb-8 animate-pulse" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
            ))}
          </div>
        </section>

        {/* Skeleton Grille de produits */}
        <section className="py-16 bg-[#F2F3F2] dark:bg-[#141917]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="h-8 w-64 bg-gray-200 dark:bg-gray-800 rounded-md mb-8 animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white dark:bg-[#0B0E0D] rounded-2xl p-4 border border-gray-100 dark:border-gray-800">
                  <div className="w-full aspect-[4/3] bg-gray-200 dark:bg-gray-800 rounded-xl mb-4 animate-pulse" />
                  <div className="w-3/4 h-5 bg-gray-200 dark:bg-gray-800 rounded-md mb-2 animate-pulse" />
                  <div className="w-1/2 h-4 bg-gray-200 dark:bg-gray-800 rounded-md animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}