'use client'

import React, { useState, useEffect } from 'react'
import axios from 'axios'
import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'
import * as yup from 'yup'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { FiEye, FiEyeOff } from 'react-icons/fi'

// Regex for Bangladesh phone number
const phoneRegex = /^(\+88)?01[3-9]\d{8}$/;

// Yup validation schema
const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').notRequired(),
  phone: yup.string().matches(phoneRegex, 'Invalid Bangladeshi phone number').required('Phone is required'),
  city: yup.string().required('City is required')
});

// Axios fetcher for SWR
const fetcher = async (url) => {
  const res = await axios.get(url)
  return res.data.data
}

// Mutation function
const updateProfileRequest = async (url, { arg }) => {
  const response = await axios.post(url, arg)
  return response.data
}

const ProfileUpdate = () => {
  const router = useRouter()

  // Get user profile data
  const { data, isLoading, error } = useSWR('/api/user/details', fetcher)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    city: ''
  })

  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  // Populate form when profile is loaded
  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || '',
        email: data.email || '',
        password: '',
        phone: data.phone || '',
        city: data.city || ''
      })
    }
  }, [data])

  const { trigger, isMutating } = useSWRMutation('/api/user/update', updateProfileRequest)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await schema.validate(formData, { abortEarly: false })
      await trigger(formData)
      toast.success('Profile updated successfully!')
      setFormData({ name: '', email: '', password: '', phone: '', city: '' })
      setTimeout(() => router.push('/'), 1500)
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const newErrors = {}
        error.inner.forEach(err => { newErrors[err.path] = err.message })
        setErrors(newErrors)
        toast.error('Please correct the highlighted errors.')
      } else {
        toast.error(error.response?.data?.message || 'Something went wrong. Please try again.')
      }
    }
  }

  if (isLoading) return <div className="text-center mt-10">Loading profile...</div>
  if (error) return <div className="text-center mt-10 text-red-500">Failed to load profile.</div>

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4 text-center">Update Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full border px-3 py-2 rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full border px-3 py-2 rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full border px-3 py-2 rounded pr-10 ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full border px-3 py-2 rounded ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">City</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className={`w-full border px-3 py-2 rounded ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
        </div>

        <button
          type="submit"
          disabled={isMutating}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {isMutating ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  )
}

export default ProfileUpdate
