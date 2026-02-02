import Image from "next/image";

export default function Features() {
  const features = [
    {
      title: "Self-Esteem",
      desc: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
      img: "/images/feature1.jpg",
    },
    {
      title: "Relationships",
      desc: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
      img: "/images/feature2.jpg",
    },
    {
      title: "Burnout",
      desc: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
      img: "/images/feature3.jpg",
    },
  ];

  return (
    <section className="py-24 bg-purple-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-purple-800 mb-12">
          My Specialties
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md p-8">
              {/* ROUNDED IMAGE */}
              <div className="relative h-56 w-full rounded-full overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover rounded-full"
                />
              </div>

              {/* TEXT */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-purple-800">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
