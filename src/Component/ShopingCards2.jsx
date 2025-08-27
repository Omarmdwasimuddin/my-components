'use client'

const products = [
  {
    id: 1,
    name: 'Basic Tee',
    href: '#',
    color: 'Sienna',
    size: 'Large',
    price: '$32.00',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-01.jpg',
    imageAlt: 'Front of Basic Tee in sienna.',
    status: 'In stock',
  },
  {
    id: 2,
    name: 'Basic Tee',
    href: '#',
    color: 'Black',
    size: 'Large',
    price: '$32.00',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
    imageAlt: 'Front of Basic Tee in black.',
    status: 'Ships in 3–4 weeks',
  },
  {
    id: 3,
    name: 'Nomad Tumbler',
    href: '#',
    color: 'White',
    price: '$35.00',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-03.jpg',
    imageAlt: 'Nomad white tumbler.',
    status: 'In stock',
  },
]

export default function CartPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Shopping Cart
        </h1>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8">
          {/* Products */}
          <div className="lg:col-span-8">
            <ul role="list" className="divide-y divide-gray-400">
              {products.map((product) => (
                <li key={product.id} className="flex py-6">
                  <div className="size-24 shrink-0 overflow-hidden rounded-md border border-gray-400">
                    <img
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <h3>
                        <a href={product.href}>{product.name}</a>
                      </h3>
                      <p className="ml-4">{product.price}</p>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      {product.color} {product.size && `| ${product.size}`}
                    </p>
                    <p
                      className={`mt-1 text-sm ${
                        product.status === 'In stock'
                          ? 'text-green-600'
                          : 'text-gray-500'
                      }`}
                    >
                      {product.status}
                    </p>

                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <label htmlFor={`qty-${product.id}`} className="sr-only">
                          Quantity
                        </label>
                        <select
                          id={`qty-${product.id}`}
                          name={`qty-${product.id}`}
                          className="rounded-md border border-gray-300 py-1.5 text-base"
                          defaultValue={1}
                        >
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                        </select>
                      </div>

                      <div className="flex">
                        <button
                          type="button"
                          className="font-medium text-indigo-600 hover:text-indigo-500"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-6 sm:p-6 lg:p-8">
              <h2 className="text-lg font-medium text-gray-900">Order summary</h2>

              <dl className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600">Subtotal</dt>
                  <dd className="text-sm font-medium text-gray-900">$99.00</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600 flex items-center gap-1">
                    Shipping estimate
                  </dt>
                  <dd className="text-sm font-medium text-gray-900">$5.00</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600 flex items-center gap-1">
                    Tax estimate
                  </dt>
                  <dd className="text-sm font-medium text-gray-900">$8.32</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <dt className="text-base font-medium text-gray-900">Order total</dt>
                  <dd className="text-base font-medium text-gray-900">$112.32</dd>
                </div>
              </dl>

              <div className="mt-6">
                <button className="w-full rounded-md bg-indigo-600 px-4 py-3 text-base font-medium text-white shadow hover:bg-indigo-700">
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}