const Header = () => {
  return (
    <header className="flex justify-between max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold">Deadlock Scrim Block</h1>
      <nav className="flex items-center ">
        <ul className="flex gap-2 ">
          <li>Home</li>
          <li>Find Scrims</li>
          <li>Schedule A Scrim</li>
          <li>About</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
