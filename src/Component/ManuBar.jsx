'use client'

import { useState } from 'react'
import { Dialog,DialogPanel,Popover,PopoverButton,PopoverGroup,PopoverPanel,} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  InformationCircleIcon,
  UserGroupIcon,
  NewspaperIcon,
  BriefcaseIcon,
  ShieldCheckIcon,
  UsersIcon,
  BookOpenIcon,
  VideoCameraIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'

const engagement = [
  { name: 'About', href: '#', icon: InformationCircleIcon },
  { name: 'Customers', href: '#', icon: UserGroupIcon },
  { name: 'Press', href: '#', icon: NewspaperIcon },
  { name: 'Careers', href: '#', icon: BriefcaseIcon },
  { name: 'Privacy', href: '#', icon: ShieldCheckIcon },
]

const resources = [
  { name: 'Community', href: '#', icon: UsersIcon },
  { name: 'Partners', href: '#', icon: GlobeAltIcon },
  { name: 'Guides', href: '#', icon: BookOpenIcon },
  { name: 'Webinars', href: '#', icon: VideoCameraIcon },
]

const blogPosts = [
  {
    id: 1,
    title: 'Boost your conversion rate',
    href: '#',
    description: 'Et et dolore officia quis nostrud esse aute cillum irure do esse.',
    date: 'Mar 16, 2023',
    datetime: '2023-03-16',
    category: { title: 'Marketing', href: '#' },
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692',
  },
  {
    id: 2,
    title: 'How to use search engine optimization to drive sales',
    href: '#',
    description: 'Optio cum necessitatibus dolor voluptatem provident commodi.',
    date: 'Mar 10, 2023',
    datetime: '2023-03-10',
    category: { title: 'Sales', href: '#' },
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixid',
  },
]

export default function ManuBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-gray-900 fixed w-full z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">EasyShop</span>
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              alt="EasyShop Logo"
              className="h-8 w-auto"
            />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop nav */}
        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-sm font-semibold text-white hover:text-indigo-400">
              Solutions
              <ChevronDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </PopoverButton>

            <PopoverPanel className="absolute left-1/2 z-10 mt-3 flex w-screen max-w-4xl -translate-x-1/2 rounded-3xl bg-gray-800 p-6 shadow-lg ring-1 ring-white/10">
              {/* Left side */}
              <div className="flex w-1/2 justify-between pr-8">
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Engagement</p>
                  <div className="space-y-2">
                    {engagement.map((item) => (
                      <a key={item.name} href={item.href} className="flex items-center gap-x-2 text-gray-400 hover:text-white">
                        <item.icon className="h-5 w-5" />
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-gray-300 mb-2">Resources</p>
                  <div className="space-y-2">
                    {resources.map((item) => (
                      <a key={item.name} href={item.href} className="flex items-center gap-x-2 text-gray-400 hover:text-white">
                        <item.icon className="h-5 w-5" />
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side */}
              <div className="grid w-1/2 grid-cols-2 gap-6 border-l border-gray-700 pl-8">
                {blogPosts.map((post) => (
                  <a key={post.id} href={post.href} className="group">
                    <img src={post.imageUrl} alt={post.title} className="rounded-lg w-full h-28 object-cover" />
                    <p className="mt-2 text-xs text-gray-400">
                      {post.date}{' '}
                      <span className="ml-2 inline-block rounded bg-gray-600 px-1.5 py-0.5 text-xs">
                        {post.category.title}
                      </span>
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-white group-hover:text-indigo-400">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">{post.description}</p>
                  </a>
                ))}
              </div>
            </PopoverPanel>
          </Popover>

          <a href="#" className="text-sm font-semibold text-white hover:text-indigo-400">Features</a>
          <a href="#" className="text-sm font-semibold text-white hover:text-indigo-400">Marketplace</a>
          <a href="#" className="text-sm font-semibold text-white hover:text-indigo-400">Company</a>
        </PopoverGroup>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a href="#" className="text-sm font-semibold text-white hover:text-indigo-400">Log in →</a>
        </div>
      </nav>

      {/* Mobile Menu */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50 bg-black/40" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-gray-900 p-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <img
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                alt="EasyShop"
                className="h-8 w-auto"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-400 hover:text-white"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <p className="font-semibold text-gray-300">Engagement</p>
              <div className="mt-2 space-y-2">
                {engagement.map((item) => (
                  <a key={item.name} href={item.href} className="flex items-center gap-x-2 text-gray-400 hover:text-white">
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-gray-300">Resources</p>
              <div className="mt-2 space-y-2">
                {resources.map((item) => (
                  <a key={item.name} href={item.href} className="flex items-center gap-x-2 text-gray-400 hover:text-white">
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <a href="#" className="block text-gray-400 hover:text-white">Features</a>
            <a href="#" className="block text-gray-400 hover:text-white">Marketplace</a>
            <a href="#" className="block text-gray-400 hover:text-white">Company</a>
          </div>

          <div className="mt-6 border-t border-gray-700 pt-6">
            <a href="#" className="block text-gray-400 hover:text-white font-semibold">Log in →</a>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}