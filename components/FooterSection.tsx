import Image from "next/image";

export default function FooterSection() {
    return (
        <footer className="bg-cream-50">


            {/* Main Footer */}
            <div className="bg-taupe-500 text-white py-16">
                <div className="container mx-auto px-8">
                    <div className="grid md:grid-cols-3 gap-8 items-center">

                        {/* Left: Social */}
                        <div className="text-center md:text-left">
                            <h4 className="text-xs uppercase tracking-[0.2em] mb-6">Follow Us</h4>
                            <div className="flex justify-center md:justify-start">
                                <a href="https://www.instagram.com/pearlycrystals9" className="hover:text-gold-400 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.315 2zm.975 2.166h-.08c-2.298 0-2.642.012-3.692.059-.974.045-1.504.208-1.857.344-.467.181-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.136.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.059 3.692v.08c0 2.298.012 2.642.059 3.692.045.974.208 1.504.344 1.857.181.467.398.8.748 1.15.35.35.683.566 1.15.748.353.136.882.3.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.208 1.858-.344.466-.181.8-.398 1.15-.748.35-.35.566-.683.748-1.15.136-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.208-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.136-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.692-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Center: Logo */}
                        <div className="text-center">
                            <h2 className="text-3xl font-serif tracking-widest mb-4">PEARL LUXURY</h2>
                            <p className="text-[10px] text-cream-200 uppercase tracking-widest">© 2024 Pearl Luxury. All rights reserved.</p>
                        </div>

                        {/* Right: Subscribe */}
                        <div className="text-center md:text-right">
                            <h4 className="text-xs uppercase tracking-[0.2em] mb-6">Subscribe to our mailing list</h4>
                            <form className="flex justify-center md:justify-end">
                                <input
                                    type="email"
                                    placeholder="Enter your email..."
                                    className="bg-transparent border border-cream-200/30 px-4 py-2 text-xs text-white placeholder-cream-200/50 focus:outline-none focus:border-white w-48"
                                />
                                <button type="submit" className="bg-white text-taupe-600 px-6 py-2 text-xs uppercase tracking-widest hover:bg-cream-100 transition-colors">
                                    Send
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
}
