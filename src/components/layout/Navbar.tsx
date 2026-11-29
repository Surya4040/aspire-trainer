"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Aspire Info', href: '/about' },
        { name: 'College Training', href: '/college-training', prominent: true },
        { name: 'Trainer Services', href: '/trainers' },
        { name: 'App Development', href: '/web-services' },
        { name: 'Online Courses', href: '/courses' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
            isScrolled 
                ? 'bg-brand-950/95 backdrop-blur-md shadow-xl shadow-black/30 py-2.5 border-b border-white/10' 
                : 'bg-brand-950/85 backdrop-blur-sm py-3.5 border-b border-white/10'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 gap-3">
                    <div className="flex items-center shrink-0">
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <div className="w-10 h-10 bg-brand-900/90 rounded-xl shadow-md shadow-accent-500/20 flex items-center justify-center border border-white/10 group-hover:border-teal-400/50 transition-all p-1.5">
                                <img src="/logo-mark.svg" alt="Aspire Info Logo" className="w-full h-full object-contain" />
                            </div>
                            <div className="text-2xl xl:text-3xl font-black tracking-tighter">
                                <span className="text-white">Aspire</span>
                                <span className="text-accent-500">.</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <nav aria-label="Primary Navigation" className="hidden lg:flex items-center space-x-3.5 xl:space-x-5">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            if (link.prominent) {
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 border ${
                                            isActive
                                                ? 'bg-teal-500/20 border-teal-400 text-white shadow-sm shadow-teal-500/30'
                                                : 'bg-teal-500/10 border-teal-400/40 text-teal-300 hover:bg-teal-500/20 hover:text-white'
                                        }`}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                                        {link.name}
                                    </Link>
                                );
                            }

                            return (
                                <Link 
                                    key={link.name} 
                                    href={link.href} 
                                    className={`text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 relative py-1 ${
                                        isActive 
                                            ? 'text-white' 
                                            : 'text-slate-300 hover:text-white'
                                    }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-400 rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                        <Link href="/college-training#enquiry-form">
                            <Button variant="secondary" className="px-4 py-2 text-[11px] uppercase tracking-wider whitespace-nowrap">
                                Partner with Us
                            </Button>
                        </Link>
                        <Link href="/trainers">
                            <Button variant="outline" className="px-3.5 py-2 text-[11px] uppercase tracking-wider bg-white/5 border-teal-400/40 text-teal-200 hover:bg-teal-500/15 hover:text-white whitespace-nowrap">
                                Request a Trainer
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Nav Toggle */}
                    <div className="flex lg:hidden items-center">
                        <button 
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                            className="p-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none"
                            aria-label="Toggle Navigation"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav Dropdown */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-brand-950/95 backdrop-blur-xl border-b border-white/10 absolute w-full left-0 top-full shadow-2xl origin-top animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-6 space-y-2">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors ${
                                        link.prominent
                                            ? 'bg-teal-500/15 border border-teal-400/40 text-teal-300'
                                            : isActive
                                                ? 'bg-white/10 text-white border border-white/20'
                                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 mt-2">
                            <Link href="/college-training#enquiry-form" onClick={() => setMobileMenuOpen(false)}>
                                <Button variant="secondary" className="w-full py-3 text-xs uppercase tracking-wider">
                                    Partner with Us
                                </Button>
                            </Link>
                            <Link href="/trainers" onClick={() => setMobileMenuOpen(false)}>
                                <Button variant="outline" className="w-full py-3 text-xs uppercase tracking-wider border-teal-400/40 text-teal-200">
                                    Request a Trainer
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
