'use client'
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast'
import * as yup from 'yup'
import useSWRMutation from 'swr/mutation'
import { useRouter } from 'next/navigation'
import { FiEye, FiEyeOff } from 'react-icons/fi';


//Phone number regex for Bangladesh
const phoneRegex = /^(\+88)?01[3-9]\d{8}$/;


// Form Validation schema
    const schema = yup.object({
        name: yup.string().required('Name is required'),
        email: yup.string().email('Invalid email').required('Email is required'),
        password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
        phone: yup.string().matches(phoneRegex, 'Phone number must be a valid Bangladeshi number (e.g. 01XXXXXXXXX)').required('Phone number is required'),
        city: yup.string().required('City is required')
    })

//SWR mutation function
    const signUpRequest = async (url, { arg }) => {
      const response = await axios.post(url, arg);
      return response.data;
    }

const SignUp = () => {

// Form state

    const [formData, setFormData] = useState({name:"", email:"", password:"", phone:"", city:""});
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

// useSWRMutation for signup
    const { trigger, isMutating } = useSWRMutation('/api/user', signUpRequest)

// Form handleChange

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when typing
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    };

// Form handleSubmit with validation
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Validate first
            await schema.validate(formData, { abortEarly: false });
            // Submit if valid
            await trigger(formData);
            // Success feedback
            toast.success('Registration successful');
            setFormData({ name: "", email: "", password: "", phone: "", city: "" });
            // Wait 1.5s before redirecting
            setTimeout(() => router.push('/login'), 1500);
        } catch (error) {
            if(error instanceof yup.ValidationError) {
                // Handle validation errors
                const newErrors = {}
                error.inner.forEach(err => {
                    newErrors[err.path] = err.message;
                })
                setErrors(newErrors)
                toast.error('Please correct the highlighted errors.')
            }else{
                // API errors
                toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
            }
        } 
    };

   return (
    <div className="max-w-md mx-auto p-6 sm:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Create Account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {['name', 'email', 'password', 'phone', 'city'].map(field => (
          <div key={field} className="relative">
            <input
              name={field}
              type={
                field === 'password'
                  ? showPassword
                    ? 'text'
                    : 'password'
                  : field === 'email'
                    ? 'email'
                    : 'text'
              }
              placeholder={
                field === 'password'
                  ? 'Password (min 6 characters)'
                  : field.charAt(0).toUpperCase() + field.slice(1)
              }
              value={formData[field]}
              onChange={handleChange}
              className={`w-full p-3 rounded border outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors[field] ? 'border-red-500' : 'border-gray-300'
              }`}
            />

            {/* Password visibility toggle */}
            {field === 'password' && (
              <span
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-blue-600"
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </span>
            )}

            {errors[field] && (
              <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={isMutating}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isMutating ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>
    </div>
  )
}

export default SignUp;