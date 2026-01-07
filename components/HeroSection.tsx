import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="grid md:grid-cols-2 gap-0">
            {/* Left Side - Image */}
            <div className="relative w-full aspect-square md:aspect-[3/4]">
                <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none"></div>
                <Image
                    src="/images/hero-model.png" // Replace with your actual image
                    alt="NARIAIDY Hero"
                    fill
                    priority
                    quality={100}
                    className="object-cover object-top"
                />
            </div>

            {/* Right Side - Welcome Text */}
            <div className="bg-cream-100 flex items-center justify-center p-8 md:p-16">
                <div className="max-w-md">
                    <h1 className="text-3xl md:text-4xl font-serif mb-6 tracking-wider">
                        TIMELESS ELEGANCE<br />REDEFINED
                    </h1>
                    <p className="text-sm md:text-base text-taupe-500 leading-relaxed mb-8">
                        Step into a world of refined beauty. At Pearl Luxury, we curate exceptional pearl jewelry that transcends trends. Our pieces are designed for the modern muse, blending classic sophistication with contemporary allure.
                    </p>
                    <a
                        href="https://www.instagram.com/pearlycrystals9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-block"
                    >
                        Buy Now
                    </a>
                </div>
            </div>
        </section>
    );
}
