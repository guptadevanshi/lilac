import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* IMAGE */}
        <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-md">
          <Image
            src="/images/about.jpg"
            alt="Flower bouquet"
            fill
            className="object-cover"
          />
        </div>

        {/* TEXT */}
        <div>
          <h2 className="text-3xl font-bold text-purple-800">
            Designed with Calm & Clarity
          </h2>
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Our designs focus on elegance, whitespace, and soft color palettes.
            We create beautiful online experiences that feel peaceful and
            refined.
          </p>
        </div>
      </div>
    </section>
  );
}
