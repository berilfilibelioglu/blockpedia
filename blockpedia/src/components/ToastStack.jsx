import { usePlayer } from "../context/PlayerContext";

/** Shows the small pop-up messages (level up, added to inventory, ...) in the top-right corner. */
export default function ToastStack() {
  const { toasts } = usePlayer();

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-50 flex flex-col items-end gap-2" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-enter mc-panel flex items-center gap-2 px-4 py-2 font-pixel text-lg">
          <span aria-hidden="true">{toast.icon}</span>
          {toast.message}
        </div>
      ))}
    </div>
  );
}
