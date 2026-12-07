import AddEntryButton from "./AddEntryButton";

const Header = ({ onAddClick }) => {
  return (
    <header className="flex items-center justify-between bg-base-100 px-6 py-4 shadow-sm">
      <h1 className="text-2xl font-bold">My Diary</h1>
      <AddEntryButton onClick={onAddClick} />
    </header>
  );
};

export default Header;
