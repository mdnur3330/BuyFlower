import React from "react";
import {
  FaCheckCircle,
  FaGlobe,
  FaDollarSign,
  FaUsers,
  FaBolt,
  FaHeadphones,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaCheckCircle className="w-10 h-10 text-[#00C4CC]" />,
      title: "Proven Expertise",
      desc: "With years of experience, 9MMSun is renowned as the top-rated SMM panel in Bangladesh, consistently delivering exceptional results.",
    },
    {
      icon: <FaGlobe className="w-10 h-10 text-[#00C4CC]" />,
      title: "Wide Range of Services",
      desc: "From Facebook to TikTok, our diverse network caters to all your social media needs, making us a one-stop solution for digital growth.",
    },
    {
      icon: <FaDollarSign className="w-10 h-10 text-[#00C4CC]" />,
      title: "Affordable Pricing",
      desc: "As a cheap SMM panel provider, we ensure that our high-quality services are accessible to all, balancing affordability with excellence.",
    },
    {
      icon: <FaUsers className="w-10 h-10 text-[#00C4CC]" />,
      title: "Customer-Centric Approach",
      desc: "We prioritize your results, tailoring our services to meet your specific goals and ensuring a personalized experience.",
    },
    {
      icon: <FaBolt className="w-10 h-10 text-[#00C4CC]" />,
      title: "Rapid Results",
      desc: "We provide fast results, helping your campaigns perform quickly and efficiently while maintaining quality.",
    },
    {
      icon: <FaHeadphones className="w-10 h-10 text-[#00C4CC]" />,
      title: "Unmatched Support",
      desc: "Our dedicated support team is always ready to assist you, ensuring your satisfaction every step of the way.",
    },
  ];

  return (
    <section className="py-20 bg-[#F9FAFA]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h4 className="text-[#00C4CC] font-semibold text-sm uppercase tracking-wide">
          Why Choose 9MMSun?
        </h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F3C3C] mt-2">
          Unveiling the Reasons Behind <br />
          <span className="text-[#00C4CC]">Our Success</span>
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mt-4">
          When elevating your social media presence, choosing the right partner is crucial.
          At 9MMSun, we stand out as the best SMM panel provider in Bangladesh,
          offering compelling reasons to choose our services.
        </p>

        {/* Features Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-white shadow-sm hover:shadow-md border border-gray-100 transition duration-300 text-left"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-[#0F3C3C] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
