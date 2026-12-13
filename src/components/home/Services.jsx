import Image from "next/image";

// Image names must match the files inside /public exactly
const SERVICES = [
  {
    image: "/Services-1.png",
    title: "FREE AND FAST DELIVERY",
    text: "Free delivery for all orders over $140",
  },
  {
    image: "/Services-2.png",
    title: "24/7 CUSTOMER SERVICE",
    text: "Friendly 24/7 customer support",
  },
  {
    image: "/Services-3.png",
    title: "MONEY BACK GUARANTEE",
    text: "We return money within 30 days",
  },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-10 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:gap-6 lg:gap-8">
        {SERVICES.map((s) => (
          <div key={s.title} className="flex flex-col items-center">
            <Image
              src={s.image}
              alt={s.title}
              width={80}
              height={80}
              className="mb-4 h-16 w-16 sm:mb-6 sm:h-20 sm:w-20"
            />
            <h3 className="mb-2 text-lg font-semibold sm:text-base lg:text-xl">
              {s.title}
            </h3>
            <p className="max-w-[260px] text-sm">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}