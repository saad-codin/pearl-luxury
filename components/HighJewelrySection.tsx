import Image from "next/image";


export default function HighJewelrySection() {
    return (
        <section className="py-16 bg-cream-50">
            <h2 className="section-title">High Jewelry</h2>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-auto md:h-[600px]">

                    {/* Left Large Feature */}
                    <div className="md:col-span-1 bg-cream-200 relative h-96 md:h-full group overflow-hidden">
                        <Image
                            src="/images/bridal-set.png"
                            alt="Bridal Jewelry"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
                        <div className="absolute bottom-6 left-6 z-20">
                            <span className="text-white text-sm uppercase tracking-widest bg-taupe-600 px-3 py-1">Bridal</span>
                        </div>
                    </div>

                    {/* Middle Single Image */}
                    <div className="md:col-span-1 relative h-96 md:h-full overflow-hidden">
                        <Image
                            src="/images/june-collection.png"
                            alt="Fine Jewelry Collection"
                            fill
                            className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                    </div>

                    {/* Right Text Area */}
                    <div className="md:col-span-2 bg-taupe-500 text-white flex items-center justify-center p-8 md:p-16 text-center">
                        <div className="max-w-xs">
                            <h3 className="text-2xl md:text-3xl font-serif mb-6 tracking-widest uppercase">
                                Exquisite Pearls
                            </h3>
                            <p className="text-sm text-cream-200 leading-relaxed mb-8 font-light">
                                Discover our collection of rare and luminous pearls, set in designs that celebrate their natural beauty. From classic strands to modern statement pieces, each creation creates an aura of timeless elegance and sophisticated luxury.
                            </p>
                            <a
                                href="https://www.instagram.com/pearlycrystals9"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-8 py-3 border border-cream-200 text-cream-200 uppercase text-xs tracking-widest hover:bg-cream-200 hover:text-taupe-500 transition-all duration-300"
                            >
                                Buy Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
