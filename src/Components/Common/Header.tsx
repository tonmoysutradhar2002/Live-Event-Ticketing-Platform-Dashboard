import Logo from "./Logo";

const Header = () => (
  <header className="bg-brand text-white">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <Logo />
    </div>
  </header>
);

export default Header;
