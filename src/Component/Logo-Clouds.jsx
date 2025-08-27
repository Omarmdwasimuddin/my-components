export default function Example() {
  return (
    <div className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold text-white">
          Trusted by the world’s most innovative teams
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Transistor */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-800 px-8 py-6">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/158x48/transistor-logo-white.svg"
              alt="Transistor"
              className="h-8"
            />
            <span className="sr-only">Transistor</span>
          </div>

          {/* Reform */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-800 px-8 py-6">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/158x48/reform-logo-white.svg"
              alt="Reform"
              className="h-8"
            />
            <span className="sr-only">Reform</span>
          </div>

          {/* Tuple */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-800 px-8 py-6">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/158x48/tuple-logo-white.svg"
              alt="Tuple"
              className="h-8"
            />
            <span className="sr-only">Tuple</span>
          </div>

          {/* Laravel */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-800 px-8 py-6">
            <img
              src="https://laravel.com/img/logomark.min.svg"
              alt="Laravel"
              className="h-8"
            />
            <span className="ml-3 text-white font-medium">Laravel</span>
          </div>

          {/* SavvyCal */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-800 px-8 py-6">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/158x48/savvycal-logo-white.svg"
              alt="SavvyCal"
              className="h-8"
            />
            <span className="sr-only">SavvyCal</span>
          </div>

          {/* Statamic */}
          <div className="flex items-center justify-center rounded-2xl bg-gray-800 px-8 py-6">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/158x48/statamic-logo-white.svg"
              alt="Statamic"
              className="h-8"
            />
            <span className="sr-only">Statamic</span>
          </div>
        </div>
      </div>
    </div>
  )
}
