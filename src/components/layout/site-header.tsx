import { navigationLinks } from "@/data/navigation";
import Link from "next/link";


export default function SiteHeader(){
    return(
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                {/* Logo */}
                <Link
                    href="#home"
                    className="text-xl font-bold tracking-tight text-white"
                >
                    Anuj<span className="text-violet-400">.</span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden items-center gap-8 md:flex">
                    {navigationLinks.map((link) => (
                        <Link 
                            key={link.href}
                            href={link.href}
                            className="text-sm text-zinc-400 transition hover:text-white"
                        >
                        {link.label}
                        </Link>
                    ))}
                </div>

                {/* Contact Button */}
                <Link
                    href="#contact"
                    className="rounded-full border border-violet-400/40 px-5 py-2 text-sm text-violet-300 transition hover:bg-violet-500 hover:text-white"
                >
                    Let&apos;s Talk
                </Link>

            </nav>
        </header>
    );
}