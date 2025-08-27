import { StarIcon } from '@heroicons/react/20/solid'

const product = {
  name: 'Basic Tee 6-Pack',
  price: '$192',
  href: '#',
  breadcrumbs: [
    { id: 1, name: 'Men', href: '#' },
    { id: 2, name: 'Clothing', href: '#' },
  ],
  images: [
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg',
      alt: 'Two each of gray, white, and black shirts laying flat.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
      alt: 'Model wearing plain black basic tee.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
      alt: 'Model wearing plain gray basic tee.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
      alt: 'Model wearing plain white basic tee.',
    },
  ],
  colors: [
    { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
    { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
    { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
  ],
  sizes: [
    { id: 'xxs', name: 'XXS', inStock: false },
    { id: 'xs', name: 'XS', inStock: true },
    { id: 's', name: 'S', inStock: true },
    { id: 'm', name: 'M', inStock: true },
    { id: 'l', name: 'L', inStock: true },
    { id: 'xl', name: 'XL', inStock: true },
    { id: '2xl', name: '2XL', inStock: true },
    { id: '3xl', name: '3XL', inStock: true },
  ],
  description:
    'The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.',
}
const reviews = { href: '#', average: 4, totalCount: 117 }

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  return (
    <div className="bg-white">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol role="list" className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            {product.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.id}>
                <div className="flex items-center">
                  <a href={breadcrumb.href} className="mr-2 text-sm font-medium text-gray-900">
                    {breadcrumb.name}
                  </a>
                  <svg
                    fill="currentColor"
                    width={16}
                    height={20}
                    viewBox="0 0 16 20"
                    aria-hidden="true"
                    className="h-5 w-4 text-gray-300"
                  >
                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                  </svg>
                </div>
              </li>
            ))}
            <li className="text-sm">
              <a href={product.href} aria-current="page" className="font-medium text-gray-500 hover:text-gray-600">
                {product.name}
              </a>
            </li>
          </ol>
        </nav>

        {/* Image gallery and Product info */}
        <div className="mx-auto max-w-2xl px-4 pt-10 pb-16 sm:px-6 lg:max-w-7xl lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:pt-16 lg:pb-24">
          {/* Image gallery */}
          <div className="lg:col-span-1">
            <div className="mx-auto max-w-2xl sm:px-6 lg:max-w-none">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                <img
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-4">
                {product.images.slice(1).map((image, index) => (
                  <div key={index} className="aspect-[4/3] overflow-hidden rounded-lg">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Product info */}
          <div className="lg:col-span-1">
            <div className="lg:border-l lg:border-gray-200 lg:pl-8">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h1>

              {/* Options */}
              <div className="mt-4">
                <h2 className="sr-only">Product information</h2>
                <p className="text-3xl tracking-tight text-gray-900">{product.price}</p>

                {/* Reviews */}
                <div className="mt-6">
                  <h3 className="sr-only">Reviews</h3>
                  <div className="flex items-center">
                    <div className="flex items-center">
                      {[0, 1, 2, 3, 4].map((rating) => (
                        <StarIcon
                          key={rating}
                          aria-hidden="true"
                          className={classNames(
                            reviews.average > rating ? 'text-gray-900' : 'text-gray-200',
                            'size-5 shrink-0',
                          )}
                        />
                      ))}
                    </div>
                    <p className="sr-only">{reviews.average} out of 5 stars</p>
                    <a href={reviews.href} className="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                      {reviews.totalCount} reviews
                    </a>
                  </div>
                </div>

                <form className="mt-10">
                  {/* Colors */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Color</h3>

                    <fieldset aria-label="Choose a color" className="mt-4">
                      <div className="flex items-center gap-x-3">
                        {product.colors.map((color) => (
                          <div key={color.id} className="flex rounded-full outline -outline-offset-1 outline-black/10">
                            <input
                              defaultValue={color.id}
                              defaultChecked={color === product.colors[0]}
                              name="color"
                              type="radio"
                              aria-label={color.name}
                              className={classNames(
                                color.classes,
                                'size-8 appearance-none rounded-full forced-color-adjust-none checked:outline-2 checked:outline-offset-2 focus-visible:outline-3 focus-visible:outline-offset-3',
                              )}
                            />
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  {/* Sizes */}
                  <div className="mt-10">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-900">Size</h3>
                      <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        Size guide
                      </a>
                    </div>

                    <fieldset aria-label="Choose a size" className="mt-4">
                      <div className="grid grid-cols-4 gap-3">
                        {product.sizes.map((size) => (
                          <label
                            key={size.id}
                            aria-label={size.name}
                            className="group relative flex items-center justify-center rounded-md border border-gray-300 bg-white p-3 has-checked:border-indigo-600 has-checked:bg-indigo-600 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-indigo-600 has-disabled:border-gray-400 has-disabled:bg-gray-200 has-disabled:opacity-25"
                          >
                            <input
                              defaultValue={size.id}
                              defaultChecked={size === product.sizes[2]}
                              name="size"
                              type="radio"
                              disabled={!size.inStock}
                              className="absolute inset-0 appearance-none focus:outline-none disabled:cursor-not-allowed"
                            />
                            <span className="text-sm font-medium text-gray-900 uppercase group-has-checked:text-white">
                              {size.name}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  <button
                    type="submit"
                    className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden"
                  >
                    Add to bag
                  </button>
                </form>
              </div>

              <div className="py-10">
                {/* Description */}
                <div>
                  <h3 className="sr-only">Description</h3>
                  <div className="space-y-6">
                    <p className="text-base text-gray-900">{product.description}</p>
                  </div>
                </div>
              </div>

              {/* FAQ Sections */}
              <div className="mt-10 space-y-6">
                {/* Features */}
                <details className="group">
                  <summary className="flex items-center justify-between p-2 bg-gray-50 rounded-md cursor-pointer">
                    <span className="text-sm font-medium text-gray-900">Features</span>
                    <span className="text-xl font-bold transition-transform duration-200">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:block">−</span>
                    </span>
                  </summary>
                  <div className="mt-2 text-sm text-gray-600">
                    <p>This 6-pack includes a variety of colors and sizes, made from ultra-soft 100% cotton with a pre-washed and pre-shrunk finish for lasting comfort.</p>
                  </div>
                </details>

                {/* Care */}
                <details className="group">
                  <summary className="flex items-center justify-between p-2 bg-gray-50 rounded-md cursor-pointer">
                    <span className="text-sm font-medium text-gray-900">Care</span>
                    <span className="text-xl font-bold transition-transform duration-200">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:block">−</span>
                    </span>
                  </summary>
                  <div className="mt-2 text-sm text-gray-600">
                    <p>Machine wash cold with like colors, tumble dry low, and avoid bleach to maintain the quality and color of your tees.</p>
                  </div>
                </details>

                {/* Shipping */}
                <details className="group">
                  <summary className="flex items-center justify-between p-2 bg-gray-50 rounded-md cursor-pointer">
                    <span className="text-sm font-medium text-gray-900">Shipping</span>
                    <span className="text-xl font-bold transition-transform duration-200">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:block">−</span>
                    </span>
                  </summary>
                  <div className="mt-2 text-sm text-gray-600">
                    <p>Shipping is free on orders over $50. Expect delivery within 3-5 business days via standard shipping.</p>
                  </div>
                </details>

                {/* Returns */}
                <details className="group">
                  <summary className="flex items-center justify-between p-2 bg-gray-50 rounded-md cursor-pointer">
                    <span className="text-sm font-medium text-gray-900">Returns</span>
                    <span className="text-xl font-bold transition-transform duration-200">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:block">−</span>
                    </span>
                  </summary>
                  <div className="mt-2 text-sm text-gray-600">
                    <p>Items can be returned within 30 days of delivery for a full refund or exchange, provided they are unused and in original packaging.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
