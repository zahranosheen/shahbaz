export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      {/* ✅ Shop Picture */}
      <img
        src="mobileshop.jpg"
        alt="Mobile Shop"
        className="rounded-lg shadow-lg mb-6"
      />

      {/* ✅ Shop Name */}
      <h1 className="text-4xl font-bold text-blue-700 mb-2">Mobile World</h1>

      {/* ✅ Tagline */}
      <p className="text-lg text-gray-700 max-w-xl">
        Discover the latest smartphones and accessories at unbeatable prices.
      </p>
    </div>
  );
}
