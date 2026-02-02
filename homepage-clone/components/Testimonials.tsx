import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE — TESTIMONIALS */}
          <div>
            <h2 className="text-3xl font-bold text-purple-800 mb-10">
              What People Say
            </h2>

            <div className="space-y-6">
              <div className="bg-purple-50 p-6 rounded-xl shadow-sm">
                <p className="text-gray-600">
                  “Absolutely loved the aesthetic and smooth experience!”
                </p>
                <h4 className="mt-4 font-semibold text-purple-800">
                  — Sarah M.
                </h4>
              </div>

              <div className="bg-purple-50 p-6 rounded-xl shadow-sm">
                <p className="text-gray-600">
                  “The design feels premium and calming at the same time.”
                </p>
                <h4 className="mt-4 font-semibold text-purple-800">
                  — Ananya R.
                </h4>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — IMAGE */}
          <div className="relative w-full h-[420px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/testimonials.jpg" 
              alt="Happy customers"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
