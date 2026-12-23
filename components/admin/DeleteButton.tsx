"use client";

export default function DeleteButton({ label }: { label: string }) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(`Ta bort "${label}" från lagret?`)) event.preventDefault();
      }}
      className="text-sm text-red-400 transition hover:text-red-300"
    >
      Ta bort
    </button>
  );
}
