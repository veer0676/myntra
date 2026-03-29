export default function Startpage() {
  return (
    <div
      style={{ backgroundImage: "url('bg2.png')" }}
      className="relative h-screen w-full bg-cover bg-center"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Header */}
      <div className="relative flex items-center justify-between px-8 py-4">
        {/* Logo */}
        <img src="netflix2.png" alt="Netflix Logo" className="h-10" />

        {/* Right side: Language + Login */}
        <div className="flex items-center space-x-4">
          <select className="bg-black/60 text-white px-2 py-1 rounded">
            <option>English</option>
            <option>Hindi</option>
            <option>Spanish</option>
            <option>Korean</option>
            <option>Japanese</option>
            <option>German</option>
            <option>French</option>
            <option>Chinese</option>
            <option>Lebanese</option>
            <option>Russian</option>
          </select>
          <button className="bg-red-600 text-white px-4 py-2 rounded">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
