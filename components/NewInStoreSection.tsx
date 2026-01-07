'use client';
import Image from "next/image";

export default function NewInStoreSection() {
    return (
        <section className="py-20 bg-cream-50">
            <h2 className="section-title">New In Store</h2>

            <div className="container mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                    {/* Product 1 */}
                    <div className="bg-white p-6 aspect-square flex flex-col items-center justify-between group cursor-pointer hover:shadow-lg transition-all duration-300">
                        <div className="w-full text-left">
                            <span className="text-taupe-400 text-xl">♡</span>
                        </div>
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold-400 p-1 relative">
                            <Image src="/images/bracelet.png" alt="Bracelet" fill className="object-cover rounded-full" />
                        </div>
                        <div className="h-4"></div>
                    </div>

                    {/* Product 2 - Featured */}
                    <div className="bg-taupe-500 p-8 aspect-square flex flex-col items-center justify-center text-center text-white relative">
                        <h4 className="font-serif tracking-widest text-sm mb-2 uppercase">Engagement Ring</h4>
                        <p className="text-xs mb-8 tracking-wider">IN 18 KT GOLD</p>

                        <div className="mb-4 text-xs font-light opacity-80">Size: 52 ▾</div>
                        <div className="mb-6 font-serif">$ 3,500</div>

                        <a
                            href="https://www.instagram.com/pearlycrystals9"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-taupe-600 px-6 py-2 text-xs uppercase tracking-widest hover:bg-cream-100 transition-colors w-full max-w-[140px] inline-block"
                        >
                            Buy Now
                        </a>
                    </div>

                    {/* Product 3 */}
                    <div className="bg-white p-6 aspect-square flex flex-col items-center justify-between group cursor-pointer hover:shadow-lg transition-all duration-300">
                        <div className="w-full text-left">
                            <span className="text-taupe-400 text-xl">♡</span>
                        </div>
                        <div className="w-32 h-32 flex items-center justify-center overflow-hidden relative">
                            <Image src="/images/choker.png" alt="Choker" fill className="object-contain transform hover:scale-110 transition-transform" />
                        </div>
                        <div className="h-4"></div>
                    </div>

                    {/* Product 4 */}
                    <div className="bg-white p-6 aspect-square flex flex-col items-center justify-between group cursor-pointer hover:shadow-lg transition-all duration-300">
                        <div className="w-full text-left">
                            <span className="text-taupe-400 text-xl">♡</span>
                        </div>
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold-400 p-1 relative">
                            <Image src="/images/boutique-set.png" alt="Boutique Set" fill className="object-cover rounded-full" />
                        </div>
                        <div className="h-4"></div>
                    </div>

                </div>

                {/* Carousel Controls */}
                <div className="flex justify-between items-center mt-8 px-2 text-taupe-400">
                    <button className="hover:text-taupe-600 transition-colors">←</button>
                    <div className="h-px bg-taupe-200 flex-grow mx-8"></div>
                    <button className="hover:text-taupe-600 transition-colors">→</button>
                </div>
            </div>
        </section>
    );
}
