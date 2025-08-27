import React from 'react';

const TeamSection = () => {
  const people = [
    {
      name: 'Leslie Alexander',
      role: 'Co-Founder / CEO',
      imageUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Michael Foster',
      role: 'Co-Founder / CTO',
      imageUrl:
        'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Dries Vincent',
      role: 'Business Relations',
      imageUrl:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Lindsay Walton',
      role: 'Front-end Developer',
      imageUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Courtney Henry',
      role: 'Designer',
      imageUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      name: 'Tom Cook',
      role: 'Director of Product',
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  ];

  const links = [
    { title: 'Learn More:', description: 'Auto Designer' },
    { title: 'Play Now:', description: 'Alcohol Designer' },
    { title: 'Drop down:', description: 'My User Experience' },
    { title: 'More Ideas:', description: 'My Team Success' },
    { title: 'Learn More:', description: 'Auto Engineer' },
    { title: 'About:', description: 'Auto Engineer' },
  ];

  return (
    <div className="bg-gray-900 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Meet our team
          </h1>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
            We're a dynamic group of individuals who are passionate about what we do and dedicated to addressing the best results for our clients.
          </p>
        </div>

        <hr className="border-gray-700 mb-16" />

        {/* Navigation Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {links.map((link, index) => (
            <div key={index} className="p-6 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
              <h3 className="text-indigo-400 font-semibold mb-2">{link.title}</h3>
              <p className="text-lg text-white">{link.description}</p>
            </div>
          ))}
        </div>

        {/* Team Members Section */}
        <div className="grid gap-20 lg:grid-cols-3">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Meet our leadership
            </h2>
            <p className="mt-6 text-lg text-gray-400">
              We're a dynamic group of individuals who are passionate about what we do and dedicated to delivering the best results for our clients.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:col-span-2">
            {people.map((person) => (
              <li key={person.name} className="bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors">
                <div className="flex items-center gap-x-6">
                  <img
                    alt={person.name}
                    src={person.imageUrl}
                    className="h-16 w-16 rounded-full ring-2 ring-gray-700"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{person.name}</h3>
                    <p className="text-sm font-semibold text-indigo-400">{person.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;