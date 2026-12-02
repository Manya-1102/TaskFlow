function Header() {
  return (
    <header className="flex flex-col items-center text-center mb-8">
      {/* Icon */}
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 via-cyan-300 to-pink-600 flex items-center justify-center text-3xl shadow-lg">
        📝
      </div>

      {/* Title */}
      <h1 className="mt-4 text-4xl font-bold text-slate-800">
        TaskFlow
      </h1>

      {/* Subtitle */}
      <p className="mt-2 text-indigo-700 text-lg">
        Stay organized and get things done...
      </p>
    </header>
  );
}

export default Header;