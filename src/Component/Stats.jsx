export default function StatsComponent() {
  return (
    <div className="bg-gray-900 py-24 sm:py-32 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Trusted by creators worldwide</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">Lorem ipsum dolor sit amet consectetur adipisicing possimus.</p>
        </div>
        
        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-1 text-center">
          <div className="bg-gray-800 p-6 shadow-lg rounded-l-xl">
            <dd className="text-4xl font-semibold mb-2">8,000+</dd>
            <dt className="text-sm text-gray-400">Creators on the platform</dt>
          </div>
          <div className="bg-gray-800 p-6 shadow-lg">
            <dd className="text-4xl font-semibold mb-2">3%</dd>
            <dt className="text-sm text-gray-400">Flat platform fee</dt>
          </div>
          <div className="bg-gray-800 p-6 shadow-lg">
            <dd className="text-4xl font-semibold mb-2">99.9%</dd>
            <dt className="text-sm text-gray-400">Uptime guarantee</dt>
          </div>
          <div className="bg-gray-800 p-6 shadow-lg rounded-r-xl">
            <dd className="text-4xl font-semibold mb-2">$70M</dd>
            <dt className="text-sm text-gray-400">Paid out to creators</dt>
          </div>
        </div>
      </div>
    </div>
  );
}