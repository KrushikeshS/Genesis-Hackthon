import { PassCard } from "./PassCard";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8 fade-in">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-gray-100 rounded-full">
                <span className="text-sm font-medium text-gray-700">
                  March 15-16, 2025
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tight text-balance">
                Unlock
                <br />
                Genesis
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 font-light max-w-lg text-balance">
                A 30-hour journey where extraordinary ideas come to life
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-black text-white font-semibold rounded-xl hover-lift hover:shadow-premium-lg transition-smooth">
                Register Now
              </button>
              <button className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-900 font-semibold rounded-xl hover-lift hover:border-gray-300 transition-smooth">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-gray-900">30h</div>
                <div className="text-sm text-gray-600 mt-1">Duration</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">100+</div>
                <div className="text-sm text-gray-600 mt-1">Participants</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600 mt-1">Prize Pool</div>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Card */}
          <div className="fade-in" style={{ animationDelay: "0.2s" }}>
            <PassCard />
          </div>
        </div>
      </div>
    </section>
  );
};
