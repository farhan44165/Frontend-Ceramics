import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/products/ProductCard';
import ProductCardSkeleton from '../../components/products/ProductCardSkeleton';
import { setSearchQuery, setSelectedCategory } from '../../features/products/productsSlice';

export default function ProductsPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const favoritesOnly =
    searchParams.get('favorites') === '1' || searchParams.get('saved') === '1';

  const products = useSelector((state) => state.products.items);
  const isHydratingProducts = useSelector((state) => state.products.isHydrating);
  const favoriteIds = useSelector((state) => state.favorites.ids);
  const selectedCategory = useSelector((state) => state.products.selectedCategory);
  const searchQuery = useSelector((state) => state.products.searchQuery);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (favoritesOnly && !favoriteIds.includes(product.id)) return false;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (!query) return true;
      return (
        (product.name || '').toLowerCase().includes(query) ||
        (product.description || '').toLowerCase().includes(query) ||
        (product.glaze || '').toLowerCase().includes(query)
      );
    });
  }, [products, favoriteIds, favoritesOnly, selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-rim pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-azure-glaze">
          Small-Batch Studio Catalog
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-cobalt-ink sm:text-5xl">
          {favoritesOnly ? 'Favorite Ceramics' : 'Handcrafted Ceramic Collections'}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cobalt-ink-muted sm:text-base">
          Explore wheel-thrown stoneware, sculptural vessels, and architectural planters—each
          piece photographed from multiple studio angles.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-rim bg-porcelain-light/70 p-3 sm:p-4">
          <div className="flex flex-col gap-3">
            <div className="min-w-0">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-cobalt-ink-muted">
                Filter by category
              </p>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selectedCategory === category}
                    onClick={() => dispatch(setSelectedCategory(category))}
                    className={`min-h-9 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-glaze focus-visible:ring-offset-2 sm:px-4 sm:text-xs ${
                      selectedCategory === category
                        ? 'bg-azure-glaze text-white shadow-sm'
                        : 'border border-slate-rim bg-porcelain text-cobalt-ink-soft hover:border-azure-glaze'
                    }`}
                  >
                    {category}
                  </button>
                ))}

                <button
                  type="button"
                  aria-pressed={favoritesOnly}
                  onClick={() => {
                    if (favoritesOnly) {
                      searchParams.delete('favorites');
                      searchParams.delete('saved');
                      setSearchParams(searchParams);
                    } else {
                      setSearchParams({ favorites: '1' });
                    }
                  }}
                  className={`inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-glaze focus-visible:ring-offset-2 sm:px-4 sm:text-xs ${
                    favoritesOnly
                      ? 'bg-azure-glaze text-white shadow-sm'
                      : 'border border-slate-rim bg-porcelain text-cobalt-ink-soft hover:border-azure-glaze'
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill={favoritesOnly ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                  </svg>
                  Favorites
                  <span className="rounded-full bg-black/5 px-1.5 py-0.5 text-[10px]">
                    {favoriteIds.length}
                  </span>
                </button>
              </div>
            </div>

            <label className="relative w-full">
              <span className="sr-only">Search products</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cobalt-ink-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search products..."
                className="w-full rounded-full border border-slate-rim bg-porcelain py-2.5 pl-10 pr-4 text-sm text-cobalt-ink outline-none transition focus:border-azure-glaze focus:ring-2 focus:ring-azure-glaze/20"
              />
            </label>
          </div>
        </div>
      </div>

      {isHydratingProducts ? (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="my-14 rounded-3xl border border-dashed border-slate-rim bg-porcelain p-10 text-center">
          <p className="font-serif text-2xl text-cobalt-ink">
            {products.length === 0 ? 'No products uploaded yet' : 'No matching ceramic pieces found'}
          </p>
          <p className="mt-2 text-sm text-cobalt-ink-muted">
            {products.length === 0
              ? 'Products added by the Admin at /admin will appear here.'
              : 'Try clearing your search filter or viewing the full studio collection.'}
          </p>
          {products.length > 0 && (
            <button
              type="button"
              onClick={() => {
                dispatch(setSelectedCategory('All'));
                dispatch(setSearchQuery(''));
                setSearchParams({});
              }}
              className="mt-5 rounded-full bg-azure-glaze px-6 py-2.5 text-xs font-semibold text-white hover:bg-azure-glaze-hover"
            >
              Show All Products
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
