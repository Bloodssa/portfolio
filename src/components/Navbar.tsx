import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/" },
    { name: "Projects", href: "/" },
    { name: "Experience", href: "/" },
]

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-gray-300 bg-white">
            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-10">
                <a href="/" className="text-xl font-black tracking-tight text-[#383838]">plchldr</a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navigation.map(nav => (
                        <a
                            key={nav.name}
                            href={nav.href}
                            className="text-sm font-medium text-[#666] transition-colors hover:text-[#1342FF]"
                        >
                            {nav.name}
                        </a>
                    ))}
                </div>

                {/* Contact */}
                <a
                    href="/contact"
                    className="hidden items-center gap-2 bg-[#383838] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1342FF] md:flex"
                >
                    Let's talk
                    <ArrowUpRight size={15} />
                </a>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    className="p-2 text-[#383838] md:hidden"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="absolute left-0 top-full z-50 w-full border-t border-gray-300 bg-white px-6 py-5 shadow-lg md:hidden">
                    <div className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="text-sm font-medium text-[#666] hover:text-[#1342FF]"
                            >
                                {item.name}
                            </a>
                        ))}

                        <a
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-center gap-2 bg-[#383838] px-4 py-3 text-sm font-medium text-white"
                        >
                            Let's talk
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar