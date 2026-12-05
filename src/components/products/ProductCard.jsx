import { lazy, memo, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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

  const mediaList = useMemo(() => getProductMediaList(product), [product]);
  const photoIndices = useMemo(
    () => mediaList.reduce((indices, media, index) => {
      if (media.type === 'image') indices.push(index);
      return indices;
    }, []),
    [mediaList]
  );
  const first3dIdx = mediaList.findIndex((m) => m.type === 'glb' || m.type === 'image3d');
  const has3d = first3dIdx !== -1;

  const [activeIdx, setActiveIdx] = useState(0);
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [previousImage, setPreviousImage] = useState(null);
  const pointerStartRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const safeIdx = mediaList.length > 0 ? activeIdx % mediaList.length : 0;
  const activeMedia = mediaList[safeIdx] || null;
  const isViewing3d = activeMedia?.type === 'glb' || activeMedia?.type === 'image3d';

  const changeMedia = useCallback((nextIdx) => {
    const nextMedia = mediaList[nextIdx];
    if (activeMedia?.type === 'image' && nextMedia?.type === 'image' && activeMedia.url !== nextMedia.url) {
      setPreviousImage(activeMedia);
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = window.setTimeout(() => setPreviousImage(null), 900);
    } else {
      window.clearTimeout(transitionTimerRef.current);
      setPreviousImage(null);
    }
    setActiveIdx(nextIdx);
  }, [activeMedia, mediaList]);

  useEffect(() => () => window.clearTimeout(transitionTimerRef.current), []);

  useEffect(() => {
    if (photoIndices.length < 2 || activeMedia?.type !== 'image' || isStageHovered) {
      return undefined;
    }

    const delayMs = 3500 + Math.random() * 6500;
    const timer = window.setTimeout(() => {
      const currentPhotoPosition = photoIndices.indexOf(safeIdx);
      const nextPhotoPosition =
        currentPhotoPosition === -1 ? 0 : (currentPhotoPosition + 1) % photoIndices.length;
      changeMedia(photoIndices[nextPhotoPosition]);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [activeMedia?.type, changeMedia, isStageHovered, photoIndices, safeIdx]);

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
        changeMedia(firstImg);
      } else {
        navigate(`/products/${product.id}`);
      }
    } else {
      changeMedia(first3dIdx);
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

    changeMedia(
      deltaX < 0 ? (safeIdx + 1) % mediaList.length : (safeIdx - 1 + mediaList.length) % mediaList.length
    );
  };

  const handleStagePointerCancel = () => {
    pointerStartRef.current = null;
  };

  const handlePrevMedia = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mediaList.length <= 1) return;
    changeMedia((safeIdx - 1 + mediaList.length) % mediaList.length);
  };

  const handleNextMedia = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mediaList.length <= 1) return;
    changeMedia((safeIdx + 1) % mediaList.length);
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
        onMouseEnter={() => setIsStageHovered(true)}
        onMouseLeave={() => setIsStageHovered(false)}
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
          <>
            {previousImage && (
              <img
                src={previousImage.url}
                alt=""
                aria-hidden="true"
                className="ceramic-photo-crossfade-out absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div
              key={activeMedia?.id || activeMedia?.url}
              className="ceramic-photo-crossfade-in absolute inset-0"
            >
              <ShimmerImage
                src={activeMedia?.url}
                alt={`${product.name} view ${safeIdx + 1}`}
                loading="lazy"
                decoding="async"
                wrapperClassName="relative h-full w-full overflow-hidden"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </>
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
              className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-transparent text-sm font-semibold text-cobalt-ink/75 opacity-90 shadow-none backdrop-blur-0 transition-all duration-200 hover:scale-110 hover:text-azure-glaze focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNextMedia}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-transparent text-sm font-semibold text-cobalt-ink/75 opacity-90 shadow-none backdrop-blur-0 transition-all duration-200 hover:scale-110 hover:text-azure-glaze focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
            >
              ›
            </button>
          </>
        )}

      </div>

      {/* Product Metadata & Link */}
      <Link to={`/products/${product.id}`} className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-azure-glaze sm:text-[11px]">
          <span>{product.category}</span>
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
