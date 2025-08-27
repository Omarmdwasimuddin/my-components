'use client'
import CountUp from "react-countup";

export default function Example() {
  return (
    <div className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-16 gap-y-20 lg:grid-cols-2">
          
          {/* Left Side Text */}
          <div className="lg:pr-8">
            <p className="text-sm font-semibold text-indigo-400">About us</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              On a mission to empower remote teams
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Aliquet nec orci mattis amet quisque ullamcorper neque, nibh sem. 
              At arcu, sit dui mi, nibh dui, diam eget aliquam. 
              Quisque id at vitae feugiat egestas.
            </p>

            {/* Our mission */}
            <h3 className="mt-12 text-2xl font-bold text-white">Our mission</h3>
            <p className="mt-4 text-gray-400 leading-7">
              Faucibus commodo massa rhoncus, volutpat. Dignissim sed eget risus enim. 
              Mattis mauris semper sed amet vitae sed turpis id. Id dolor praesent donec est. 
              Odio penatibus risus viverra tellus varius sit neque erat velit.
            </p>
            <p className="mt-4 text-gray-400 leading-7">
              Et vitae blandit facilisi magna lacus commodo. Vitae sapien duis odio id et. 
              Id blandit molestie auctor fermentum dignissim. 
              Lacus diam tincidunt ac cursus in vel. Mauris varius vulputate et ultrices hac adipiscing egestas. 
              Iaculis convallis ac tempor et ut. Ac lorem vel integer orci.
            </p>

            {/* The numbers */}
            <h3 className="mt-12 text-2xl font-bold text-white">The numbers</h3>
            <div className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-4 border-t border-gray-700 pt-6">
              <div className="text-center border-r border-gray-700 pr-4">
                <p className="text-3xl font-bold text-white">
                  $<CountUp end={150} duration={6} suffix="M" />
                </p>
                <p className="mt-2 text-sm text-gray-400">Raised</p>
              </div>

              <div className="text-center border-r border-gray-700 pr-4">
                <p className="text-3xl font-bold text-white">
                  <CountUp end={30} duration={6} suffix="K" />
                </p>
                <p className="mt-2 text-sm text-gray-400">Companies</p>
              </div>

              <div className="text-center border-r border-gray-700 pr-4">
                <p className="text-3xl font-bold text-white">
                  <CountUp end={1.5} duration={6} decimals={1} suffix="M" />
                </p>
                <p className="mt-2 text-sm text-gray-400">Deals Closed</p>
              </div>

              <div className="text-center">
                <p className="text-3xl font-bold text-white">
                  <CountUp end={200} duration={8} suffix="M" />
                </p>
                <p className="mt-2 text-sm text-gray-400">Leads Generated</p>
              </div>
            </div>
          </div>

          {/* Right Side Images */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1551836022-4c4c79ecde51"
              alt=""
              className="rounded-xl bg-gray-800 object-cover translate-y-4"
            />
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt=""
              className="rounded-xl bg-gray-800 object-cover -translate-y-4"
            />
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
              alt=""
              className="rounded-xl bg-gray-800 object-cover translate-y-4"
            />
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
              alt=""
              className="rounded-xl bg-gray-800 object-cover -translate-y-4"
            />
          </div>

        </div>
      </div>
    </div>
  )
}
