import { lazy, memo, Suspense, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toggleFavorite } from '../../features/favorites/favoritesSlice';
import { showToast } from '../../features/ui/uiSlice';
import { formatPKR, hasProductPrice } from '../../utils/currency';
import { getProductMediaList } from '../../utils/productMedia';
import Scene3DLoader from '../common/Scene3DLoader';
import ShimmerImage from '../common/ShimmerImage';

const CeramicScene3D = lazy(() => import('../common/CeramicScene3D'));

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isFavorite = useSelector((state) => state.favorites.ids.includes(product.id));

  const mediaList = getProductMediaList(product);
  const first3dIdx = mediaList.findIndex((m) => m.type === 'glb' || m.type === 'image3d');
  const has3d = first3dIdx !== -1;
  const allStaticImages = mediaList.every((m) => m.type === 'image');

  const [activeIdx, setActiveIdx] = useState(0);
  const pointerStartRef = useRef(null);

  const safeIdx = mediaList.length > 0 ? activeIdx % mediaList.length : 0;
  const activeMedia = mediaList[safeIdx] || null;
  const isViewing3d = activeMedia?.type === 'glb' || activeMedia?.type === 'image3d';

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(product.id));
    dispatch(
      showToast({
        message: isFavorite
          ? `Removed ${product.name} from favorites`
          : `Added ${product.name} to favorites`,
      })
    );
  };

  const handleJumpTo3d = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!has3d) return;
    if (isViewing3d) {
      const firstImg = mediaList.findIndex((m) => m.type === 'image');
      if (firstImg !== -1) {
        setActiveIdx(firstImg);
      } else {
        navigate(`/products/${product.id}`);
      }
    } else {
      setActiveIdx(first3dIdx);
    }
  };

  const handleStagePointerDown = (e) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleStagePointerUp = (e) => {
    const start = pointerStartRef.current;
    if (!start || e.pointerType !== 'touch' || activeMedia?.type !== 'image' || mediaList.length <= 1) {
      return;
    }

    const deltaX = e.clientX - start.x;
    const deltaY = e.clientY - start.y;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    setActiveIdx((prev) =>
      deltaX < 0 ? (prev + 1) % mediaList.length : (prev - 1 + mediaList.length) % mediaList.length
    );
  };

  const handleStagePointerCancel = () => {
    pointerStartRef.current = null;
  };

  const handlePrevMedia = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mediaList.length <= 1) return;
    setActiveIdx((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };

  const handleNextMedia = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mediaList.length <= 1) return;
    setActiveIdx((prev) => (prev + 1) % mediaList.length);
  };

  const handleStageClick = (e) => {
    if (e.target.closest('button')) return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (start) {
      const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (moved > 6) return;
    }
    navigate(`/products/${product.id}`);
  };

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-rim bg-porcelain transition duration-300 hover:-translate-y-1 hover:border-azure-glaze hover:shadow-warm"
    >
      {/* Visual Preview Stage: Smooth Auto-Crossfade Photos or Live 3D View */}
      <div
        onPointerDown={handleStagePointerDown}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerCancel}
        onClick={handleStageClick}
        className="relative flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden bg-porcelain-light touch-pan-y"
      >
        {activeMedia?.type === 'glb' ? (
          <Suspense fallback={<Scene3DLoader compact className="h-full w-full rounded-none" />}>
            <CeramicScene3D
              mode="single"
              model3dType="glb"
              model3dUrl={activeMedia.url}
              productName={product.name}
              compact
              className="h-full w-full rounded-none"
            />
          </Suspense>
        ) : activeMedia?.type === 'image3d' ? (
          <Suspense fallback={<Scene3DLoader compact className="h-full w-full rounded-none" />}>
            <CeramicScene3D
              mode="single"
              model3dType="image3d"
              image3dUrl={activeMedia.url}
              productName={product.name}
              compact
              className="h-full w-full rounded-none"
            />
          </Suspense>
        ) : mediaList.length > 0 ? (
          <div className="relative h-full w-full overflow-hidden p-3">
            <div
              key={activeMedia?.id || activeMedia?.url}
              className="ceramic-slide-fade absolute inset-3 flex items-center justify-center"
            >
              <ShimmerImage
                src={activeMedia?.url}
                alt={`${product.name} view ${safeIdx + 1}`}
                loading="lazy"
                decoding="async"
                wrapperClassName="relative h-full w-full overflow-hidden rounded-xl"
                className="h-full w-full rounded-xl object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-porcelain px-3 text-center text-xs text-cobalt-ink-muted">
            No media uploaded
          </div>
        )}

        {/* Top-left 3D badge / switcher */}
        {has3d && (
          <button
            type="button"
            onClick={handleJumpTo3d}
            title={isViewing3d ? 'Viewing 3D' : 'Switch to 3D view'}
            className={`absolute left-3 top-3 z-10 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider shadow-sm transition ${
              isViewing3d
                ? 'border-azure-glaze bg-azure-glaze text-white'
                : 'border-slate-rim bg-porcelain-light/95 text-azure-glaze hover:border-azure-glaze hover:bg-azure-glaze hover:text-white'
            }`}
          >
            3D
          </button>
        )}

        {/* Top-right Favorite button */}
        <button
          type="button"
          onClick={handleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          className={`absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-rim shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 sm:right-3 sm:top-3 ${
            isFavorite
              ? 'animate-heart-pop bg-azure-glaze text-white shadow-[0_4px_12px_-2px_rgba(28,153,237,0.5)]'
              : 'bg-porcelain-light/95 text-cobalt-ink hover:bg-azure-glaze hover:text-white'
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>

        {/* Previous & Next navigation buttons when multiple views exist */}
        {mediaList.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevMedia}
              aria-label="Previous photo"
              className="absolute left-2.5 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-rim bg-porcelain-light/95 text-sm font-semibold text-cobalt-ink opacity-90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-azure-glaze hover:bg-azure-glaze hover:text-white focus-visible:opacity-100 sm:flex md:opacity-0 md:group-hover:opacity-100"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNextMedia}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-rim bg-porcelain-light/95 text-sm font-semibold text-cobalt-ink opacity-90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-azure-glaze hover:bg-azure-glaze hover:text-white focus-visible:opacity-100 sm:flex md:opacity-0 md:group-hover:opacity-100"
            >
              ›
            </button>
          </>
        )}

        {/* Subtle indicator dots when multiple items exist */}
        {mediaList.length > 1 && (
          <div className="pointer-events-none absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-rim/60 bg-porcelain-light/90 px-2.5 py-1 shadow-sm backdrop-blur-sm sm:pointer-events-auto">
            {mediaList.map((m, idx) => (
              <span
                key={`mobile-${m.id || idx}`}
                aria-hidden="true"
                className={`h-1.5 rounded-full sm:hidden ${
                  idx === safeIdx ? 'w-4 bg-azure-glaze' : 'w-1.5 bg-slate-rim'
                }`}
              />
            ))}
            {mediaList.map((m, idx) => (
              <button
                key={`desktop-${m.id || idx}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                aria-label={`View media ${idx + 1}`}
                className={`hidden h-1.5 rounded-full transition-all duration-300 sm:block ${
                  idx === safeIdx ? 'w-4 bg-azure-glaze' : 'w-1.5 bg-slate-rim hover:bg-cobalt-ink-muted'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Metadata & Link */}
      <Link to={`/products/${product.id}`} className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-azure-glaze sm:text-[11px]">
          <span>{product.category}</span>
          {mediaList.length > 1 ? (
            <span className="hidden font-medium normal-case tracking-normal text-cobalt-ink-muted sm:inline">
              {allStaticImages ? `${mediaList.length} photos` : `${mediaList.length} views`}
            </span>
          ) : isViewing3d ? (
            <span className="hidden font-medium normal-case tracking-normal text-cobalt-ink-muted sm:inline">
              {activeMedia.type === 'glb' ? 'Interactive 3D' : '3D Tilt View'}
            </span>
          ) : null}
        </div>

        <div className="mt-1 flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 font-serif text-base font-semibold leading-snug text-cobalt-ink sm:text-xl">
            {product.name}
          </h3>
          {hasProductPrice(product.price) && (
            <span className="hidden shrink-0 rounded-full border border-slate-rim bg-porcelain-light px-2.5 py-0.5 text-sm font-bold text-cobalt-ink sm:inline-flex">
              {formatPKR(product.price)}
            </span>
          )}
        </div>

        <div className="mt-2 hidden flex-1 sm:block">
          <p className="line-clamp-2 text-sm leading-relaxed text-cobalt-ink-muted">
            {product.description}
          </p>
        </div>

        <div className="mt-4 hidden items-center justify-between border-t border-slate-rim/70 pt-3 text-xs text-cobalt-ink-muted sm:flex">
          <span className="truncate pr-2">{product.glaze}</span>
          <span className="shrink-0 font-semibold text-azure-glaze group-hover:underline">
            Explore →
          </span>
        </div>
      </Link>
    </article>
  );
}

export default memo(ProductCard);
