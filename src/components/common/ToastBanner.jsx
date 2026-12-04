import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearToast } from '../../features/ui/uiSlice';

export default function ToastBanner() {
  const dispatch = useDispatch();
  const toast = useSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => dispatch(clearToast()), 3800);
    return () => window.clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed inset-x-4 bottom-24 z-50 flex justify-center sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-20 sm:-translate-x-1/2 sm:px-4">
      <div
        role="status"
        className={`animate-toast-pop flex w-full max-w-sm items-start justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-xl sm:w-max sm:items-center ${
          isError ? 'bg-red-700 text-porcelain-light' : 'bg-cobalt-ink text-porcelain-light'
        }`}
      >
        <span className="min-w-0 flex-1 break-words">{toast.message}</span>
        <button
          type="button"
          onClick={() => dispatch(clearToast())}
          className="shrink-0 text-xs opacity-75 hover:opacity-100"
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
