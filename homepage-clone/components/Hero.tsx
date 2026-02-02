import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-purple-50 to-white pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT TEXT */}
        <div>
          <h1 className="text-5xl font-bold text-purple-800 leading-tight">
            Soft & Elegant Websites
          </h1>
          <p className="mt-6 text-gray-600 text-xl">
            Beautiful, calming layouts crafted for creatives and brands.
          </p>
          <button className="mt-8 bg-purple-700 text-white px-8 py-3 rounded-full text-lg">
            Start Your Project
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/images/hero.jpg"
            alt="Lifestyle flatlay"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
