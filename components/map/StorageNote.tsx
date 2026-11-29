"use client";

/** Said once, plainly: there are no accounts, so progress lives in this browser. */
export function StorageNote({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div role="note" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[6px] border-[1.5px] border-frame bg-hi-soft px-4 py-3 text-sm text-[#221e1a]">
      <span>Your progress is saved in this browser only.</span>
      <button className="btn btn-ghost text-sm" onClick={onDismiss}>
        Got it
      </button>
    </div>
  );
}
