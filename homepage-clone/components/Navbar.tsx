export default function Navbar() {
  return (
    <nav className="w-full border-b">
      <div className="text-black bg-white mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Brand</h1>
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
        </div>
        <button className="text-black bg-white px-4 py-2 rounded-lg text-sm">
          Sign Up
        </button>
      </div>
    </nav>
  );
}
