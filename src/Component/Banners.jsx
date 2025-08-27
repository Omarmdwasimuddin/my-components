'use client'

import { XMarkIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import { TypeAnimation } from 'react-type-animation'

export default function Banner() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="relative isolate flex items-center gap-x-6 overflow-hidden bg-gray-900/70 px-6 py-3 sm:px-3.5">
      {/* Gradient Background Shapes */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-[max(-7rem,calc(50%-52rem))] -z-10 -translate-y-1/2 transform-gpu blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)',
          }}
          className="aspect-577/310 w-144.25 bg-gradient-to-r from-pink-400 to-indigo-500 opacity-30"
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-sm text-white">
          <strong className="font-semibold">📚 Smart Book Hub</strong>
          <svg
            viewBox="0 0 2 2"
            aria-hidden="true"
            className="mx-2 inline size-0.5 fill-current"
          >
            <circle r={1} cx={1} cy={1} />
          </svg>

          <TypeAnimation
            sequence={[
              'Access VAT & Customs Guides online.',
              2000,
              'Read Softcopy Books with Yearly Subscription.',
              2000,
              'Buy Hardcopy Books & Study Materials.',
              2000,
              'Stay Updated with Expert Blogs & Tips.',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            style={{ display: 'inline-block' }}
          />
        </p>

        <a
          href="/subscription"
          className="flex-none rounded-full bg-white/10 px-3.5 py-1 text-sm font-semibold text-white shadow hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Subscribe Now <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <div className="flex flex-1 justify-end">
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="-m-3 p-3 focus-visible:outline-none"
        >
          <span className="sr-only">Dismiss</span>
          <XMarkIcon aria-hidden="true" className="size-5 text-gray-100" />
        </button>
      </div>
    </div>
  )
}