'use client'
import React from 'react'
import useSWR from 'swr'
import axios from 'axios'


const dataFetcher = (url) => axios.get(url).then(res => res.data)

const Product = () => {
  const { data, error, isLoading } = useSWR('/api/product', dataFetcher)

  if (isLoading) {
    return (
      <div className="w-full bg-white py-4 shadow text-center text-gray-500 animate-pulse">
        Loading products...
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full bg-red-100 text-red-700 py-4 text-center shadow">
        Failed to load products. Please refresh the page.
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.data?.map((product) => (
          <div
            key={product.id}
            className="border rounded shadow-sm p-4 bg-white hover:shadow-md transition"
          >
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded mb-3"
              />
            )}

            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-sm text-gray-500 mb-1">
              {product.description || 'No description'}
            </p>
            <p className="text-blue-600 font-semibold">Price: ${product.price}</p>
            <p className="text-sm text-gray-700">Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product
