import Image from "next/image";

export default function FallCollectionSection() {
    return (
        <section className="grid md:grid-cols-3 items-center">
            {/* Left Text Content */}
            <div className="md:col-span-1 bg-cream-100 flex items-center justify-center p-12 order-2 md:order-1 h-full">
                <div className="max-w-xs md:mr-[-100px] z-10 bg-cream-100/90 p-8 md:bg-transparent md:p-0">
                    <h2 className="text-2xl md:text-3xl font-serif mb-6 tracking-widest uppercase text-taupe-600">
                        The Art of Pearls
                    </h2>
                    <p className="text-sm text-taupe-500 leading-relaxed mb-8">
                        Experience the essence of Pearl Luxury, where timeless design meets distinctive craftsmanship. Each piece is handcrafted using only the finest imported pearls, meticulously selected for their radiant luster and flawless quality. Adorn yourself in jewelry that tells a story of elegance and sophistication.
                    </p>
                    <a
                        href="https://www.instagram.com/pearlycrystals9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-2 border border-taupe-400 text-taupe-600 uppercase text-xs tracking-widest hover:bg-taupe-600 hover:text-white transition-all duration-300"
                    >
                        Buy Now
                    </a>
                </div>
            </div>

            {/* Right Image */}
            <div className="md:col-span-2 order-1 md:order-2 relative w-full aspect-square md:aspect-[16/10] overflow-hidden">
                <Image
                    src="/images/boutique-set.png"
                    alt="Fall in the City Collection"
                    fill
                    quality={100}
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 66vw"
                />
                <div className="absolute inset-0 bg-taupe-500/10 mix-blend-multiply z-10 pointer-events-none"></div>
            </div>
        </section>
    );
}
