'use client'
import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
  };

  return (
    <div className="isolate bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Get in touch</h2>
          <p className="mt-4 text-lg text-gray-400">
            Proin volutpat consequat porttitor cras nullam gravida at.
          </p>
          <p className="mt-2 text-gray-400">
            Orci molestie a eu arcu. Sed ut tincidunt integer elementum id sem. Arcu sed malesuada et magna.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row">
          {/* Left Side - Contact Information */}
          <div className="lg:w-2/5 space-y-8 pr-0 lg:pr-12">
            <div className="flex items-start">
              <div className="mr-4 mt-1 flex-shrink-0">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Address</h3>
                <p className="text-gray-400">545 Mavis Island<br />Chicago, IL 99191</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="mr-4 flex-shrink-0">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                <p className="text-gray-400">+1 (555) 234-5678</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="mr-4 flex-shrink-0">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <p className="text-gray-400">hello@example.com</p>
              </div>
            </div>
            
            <div className="pt-8">
              <h3 className="text-xl font-semibold text-white mb-4">Why choose us?</h3>
              <p className="text-gray-400 mb-4">
                Our team of experts is dedicated to providing the best service possible. We pride ourselves on our attention to detail and commitment to excellence.
              </p>
              <p className="text-gray-400">
                Whether you have a question about our services, need assistance with a project, or just want to say hello, we'd love to hear from you.
              </p>
            </div>
          </div>
          
          {/* Border Divider */}
          <div className="hidden lg:block mx-8">
            <div className="h-auto w-px bg-gray-700"></div>
          </div>
          
          {/* Horizontal Divider - Visible on mobile, hidden on larger screens */}
          <div className="lg:hidden w-full my-8">
            <div className="h-px w-full bg-gray-700"></div>
          </div>
          
          {/* Right Side - Contact Form */}
          <div className="lg:w-3/5 pl-0 lg:pl-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-semibold text-white mb-2">
                    First name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    id="first-name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                    placeholder=""
                  />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-semibold text-white mb-2">
                    Last name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    id="last-name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                    placeholder=""
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                  placeholder=""
                />
              </div>
              
              <div>
                <label htmlFor="phone-number" className="block text-sm font-semibold text-white mb-2">
                  Phone number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone-number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                  placeholder=""
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
                />
              </div>
              
              <div>
                <button
                  type="submit"
                  className="w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;