import { useEffect, useRef } from "react";

export const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Problem Statements",
      description: "Real-world challenges from industry leaders that push the boundaries of innovation",
    },
    {
      title: "Mentorship",
      description: "Guidance from experienced professionals and technical experts throughout the event",
    },
    {
      title: "Networking",
      description: "Connect with like-minded innovators, sponsors, and potential collaborators",
    },
    {
      title: "Prizes & Recognition",
      description: "Compete for substantial prizes and recognition from leading tech companies",
    },
  ];

  return (
    <section ref={sectionRef} className="py-32 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-20 reveal">
          <div className="inline-block px-4 py-2 bg-white rounded-full mb-6 shadow-premium">
            <span className="text-sm font-medium text-gray-700">About the Event</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Where innovation meets excellence
          </h2>
          <p className="text-xl text-gray-600 font-light text-balance">
            GENESIS is a 30-hour intensive hackathon held at VESIT campus. 
            Participants receive carefully crafted problem statements and must 
            create innovative solutions that exceed expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 reveal">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-premium hover-lift transition-smooth"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 bg-black rounded-3xl p-12 md:p-16 text-center reveal">
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
            Ready to build the future?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto text-balance">
            Join us for an unforgettable experience of innovation, collaboration, and creation.
          </p>
          <button className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover-lift hover:shadow-premium-lg transition-smooth">
            Register for Genesis
          </button>
        </div>
      </div>
    </section>
  );
};
