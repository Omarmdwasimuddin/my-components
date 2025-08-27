const products = [
  {
    id: 1,
    name: 'Leather Long Wallet',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-01.jpg',
    imageAlt: 'Leather Long Wallet.',
    price: '$75',
    color: 'Natural',
  },
  {
    id: 2,
    name: 'Machined Pencil and Pen Set',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-02.jpg',
    imageAlt: 'Machined Pencil and Pen Set.',
    price: '$70',
    color: 'Black',
  },
  {
    id: 3,
    name: 'Mini-Sketchbooks',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-03.jpg',
    imageAlt: 'Mini-Sketchbooks.',
    price: '$27',
    color: 'Light Brown',
  },
  {
    id: 4,
    name: 'Organizer Set',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-04.jpg',
    imageAlt: 'Organizer Set.',
    price: '$149',
    color: 'Walnut',
  },
]

export default function Example() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Trending products
          </h2>
          <a
            href="#"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Shop the collection <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* Products Grid */}
        <div className="mt-8 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300"
            >
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100 xl:aspect-[7/8]">
                <img
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  className="h-full w-full object-cover object-center group-hover:opacity-90 transition"
                />
              </div>

              <h3 className="mt-4 text-sm font-medium text-gray-800">{product.name}</h3>
              <p className="text-sm text-gray-500">{product.color}</p>
              <p className="mt-1 text-lg font-semibold text-gray-900">{product.price}</p>

              {/* Add to Cart Button */}
              <div className="mt-4">
                <button className="w-full rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}