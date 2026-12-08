import AddEntryButton from "./AddEntryButton";

function Header({ onAddClick }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-base-300 px-6 py-5">
      <div className="flex items-center gap-4">
        <svg
          viewBox="0 0 48 48"
          className="h-11 w-11 shrink-0 text-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M24 42V20" />
          <path d="M24 28C16 28 11 22 11 14c8 0 13 6 13 14z" />
          <path d="M24 22c0-7 4-12 12-13 0 8-5 13-12 13z" />
        </svg>
        <div>
          <h1 className="font-display text-4xl font-semibold leading-none">My Diary</h1>
          <p className="mt-2 hidden text-xs uppercase tracking-widest text-base-content/60 sm:block"></p>
        </div>
      </div>
      <AddEntryButton onClick={onAddClick} />
    </header>
  );
}

export default Header;
