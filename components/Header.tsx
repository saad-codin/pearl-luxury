'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-6">
                <div className="flex items-center justify-between">
                    {/* Left Navigation */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="#" className="nav-link">New Arrivals</Link>
                        <Link href="#" className="nav-link">Fine Jewelry</Link>
                    </div>

                    {/* Logo */}
                    <Link href="/" className="text-2xl md:text-3xl font-serif tracking-widest text-taupe-600">
                        PEARL LUXURY 
                    </Link>

                    {/* Right Navigation */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="#" className="nav-link">Jewelry Collection</Link>
                        <Link href="#" className="nav-link">About</Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-taupe-600"
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 space-y-4">
                        <Link href="#" className="block nav-link">New Arrivals</Link>
                        <Link href="#" className="block nav-link">Fine Jewelry</Link>
                        <Link href="#" className="block nav-link">Jewelry Collection</Link>
                        <Link href="#" className="block nav-link">About Nariaidy</Link>
                    </div>
                )}
            </nav>
        </header>
    );
}
