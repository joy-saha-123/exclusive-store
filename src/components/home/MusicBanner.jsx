import Image from "next/image";
import Link from "next/link";

export default function MusicBanner() {
  return (
    <section className="mx-auto mt-20 max-w-[1202px] px-4">
      <Link
        href="/products"
        className="block overflow-hidden rounded bg-black"
      >
        <Image
          src="/banner-2.png"
          alt="Enhance Your Music Experience"
          width={1170}
          height={500}
          className="h-auto w-full object-cover"
          priority
        />
      </Link>
    </section>
  );
}