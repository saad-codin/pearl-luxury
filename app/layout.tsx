import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "NARIAIDY - Luxury Jewelry",
    description: "Discover exquisite jewelry pieces crafted with precision and elegance",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
