import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/lib/constants';

export function Footer() {
    return (
        <footer className="bg-brand-950 text-slate-300 border-t border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 mb-4 group">
                            <div className="w-9 h-9 rounded-lg bg-brand-900 border border-white/10 text-white flex items-center justify-center group-hover:border-teal-400/40 transition-colors p-1.5">
                                <img src="/logo-mark.svg" alt="Aspire Info Logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-xl font-black tracking-tight text-white group-hover:text-teal-300 transition-colors">
                                Aspire<span className="text-accent-500">.</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                            Aspire Info partners with engineering, arts and science colleges to deliver industry-oriented technical training, technical trainer services, application development, and online courses.
                        </p>
                        <div className="text-xs text-teal-400 font-semibold tracking-wide">
                            Institutional Technology Training Partner
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Institutional Services</h3>
                        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
                            <li><Link href="/college-training" className="hover:text-white transition-colors">College Technical Training</Link></li>
                            <li><Link href="/college-training#formats" className="hover:text-white transition-colors">Training Formats</Link></li>
                            <li><Link href="/trainers" className="hover:text-white transition-colors">Technical Trainer Services</Link></li>
                            <li><Link href="/trainers#trainer-form" className="hover:text-white transition-colors">Request a Technical Trainer</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Engineering &amp; Learning</h3>
                        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
                            <li><Link href="/web-services" className="hover:text-white transition-colors">Application Development</Link></li>
                            <li><Link href="/courses" className="hover:text-white transition-colors">Online Courses</Link></li>
                            <li><Link href="/portal" className="hover:text-white transition-colors">Cloud Practice IDE</Link></li>
                            <li><Link href="/digital-marketing" className="hover:text-white transition-colors">Digital Marketing &amp; SEO</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Direct Contact</h3>
                        <p className="text-xs sm:text-sm text-slate-400 mb-1">
                            Email: <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-200 hover:text-teal-300 transition-colors">{CONTACT_INFO.email}</a>
                        </p>
                        <p className="text-xs sm:text-sm text-slate-400 mb-2">
                            Alt Email: <a href={`mailto:${CONTACT_INFO.secondaryEmail}`} className="text-slate-200 hover:text-teal-300 transition-colors">{CONTACT_INFO.secondaryEmail}</a>
                        </p>
                        <p className="text-xs sm:text-sm text-slate-400 mb-5">
                            Phone: <a href={CONTACT_INFO.phoneHref} className="text-slate-200 hover:text-teal-300 transition-colors">{CONTACT_INFO.phoneDisplay}</a>
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                            <Link
                                href="/college-training#enquiry-form"
                                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 rounded-lg shadow-lg shadow-accent-500/20 transition-all"
                            >
                                Partner with Us
                            </Link>
                            <a
                                href={getWhatsAppUrl("general")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors"
                            >
                                <MessageCircle className="w-3.5 h-3.5" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p>&copy; {new Date().getFullYear()} Aspire Info. All rights reserved.</p>
                    <div className="flex flex-wrap gap-6 text-slate-400">
                        <Link href="/about" className="hover:text-white transition-colors">About Aspire Info</Link>
                        <Link href="/college-training" className="hover:text-white transition-colors">College Training</Link>
                        <Link href="/trainers" className="hover:text-white transition-colors">Trainer Services</Link>
                        <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                        <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
                        <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
