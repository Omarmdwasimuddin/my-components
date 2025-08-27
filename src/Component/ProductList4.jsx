const products = [
  {
    id: 1,
    name: 'Zip Tote Basket',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-05-image-card-01.jpg',
    imageAlt: 'Zip Tote Basket',
    price: '$140',
    color: 'White and black',
  },
  {
    id: 2,
    name: 'Zip High Wall Tote',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-05-image-card-02.jpg',
    imageAlt: 'Zip High Wall Tote',
    price: '$150',
    color: 'White and blue',
  },
  {
    id: 3,
    name: 'Halfsz Tote',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-05-image-card-03.jpg',
    imageAlt: 'Halfsz Tote',
    price: '$210',
    color: 'Clay',
  },
  {
    id: 4,
    name: 'High Wall Tote',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-05-image-card-04.jpg',
    imageAlt: 'High Wall Tote',
    price: '$210',
    color: 'Black and orange',
  },
]

export default function Example() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Customers also bought
        </h2>

        {/* Products Grid */}
        <div className="mt-8 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              {/* Image + Gradient + Price Overlay */}
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100 relative">
                <img
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  className="h-full w-full object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
                />

                {/* Gradient Overlay (full image, like before) */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />

                {/* Price Tag */}
                <div className="absolute bottom-4 right-4 rounded-md bg-gray-900 bg-opacity-80 px-2 py-1">
                  <p className="text-sm font-medium text-white">{product.price}</p>
                </div>
              </div>

              {/* Product Info */}
              <h3 className="mt-4 text-sm font-medium text-gray-900">
                {product.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{product.color}</p>

              {/* Add to Bag Button */}
              <button className="mt-4 w-full rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200">
                Add to Card
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}