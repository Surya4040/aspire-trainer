"use client";
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
    CheckCircle2,
    Send,
    MessageCircle,
    BookOpen,
    GraduationCap,
    Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CollegeTrainingSection } from '@/components/sections/CollegeTrainingSection';
import { Features } from '@/components/sections/Features';
import { COLLEGE_TRAINING_PROGRAMS, TRAINING_FORMATS } from '@/lib/programs';
import { CONTACT_INFO, getWhatsAppUrl } from '@/lib/constants';
import { FormErrorAlert } from '@/components/ui/FormErrorAlert';
import { submitInquiry } from '@/lib/submit-inquiry';

function CollegeTrainingEnquiryForm() {
    const searchParams = useSearchParams();
    const initialProgram = searchParams.get('program') || COLLEGE_TRAINING_PROGRAMS[0].title;
    const [selectedProgram, setSelectedProgram] = useState(initialProgram);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError(null);
        const form = e.currentTarget;
        const formData = new FormData(form);

        const result = await submitInquiry({
            type: "College Technical Training Partnership Enquiry",
            collegeName: formData.get("collegeName"),
            contactPerson: formData.get("contactPerson"),
            designation: formData.get("designation"),
            department: formData.get("department"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            program: formData.get("program"),
            studentCount: formData.get("studentCount"),
            duration: formData.get("duration"),
            dates: formData.get("dates"),
            deliveryMode: formData.get("deliveryMode"),
            message: formData.get("message"),
            _subject: `College Training Enquiry: ${formData.get("collegeName")} - Aspire Info`,
        });

        setSubmitting(false);
        if (result.ok) {
            setSubmitted(true);
            form.reset();
        } else {
            setSubmitError(result.error || "Unable to deliver email automatically.");
        }
    };

    return (
        <section id="enquiry-form" className="py-24 bg-brand-950 text-white relative overflow-hidden">
            <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-brand-900/90 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
                        <div className="text-center max-w-2xl mx-auto mb-10">
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                                Institutional Collaboration
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-3">
                                College Training Enquiry Form
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300 font-light">
                                Share your department requirements, student count, and preferred schedule. Final syllabus, duration, and delivery mode will be customized to match your institution&apos;s academic calendar.
                            </p>
                        </div>

                        {submitError && (
                            <div className="mb-6">
                                <FormErrorAlert error={submitError} channel="college-training" />
                            </div>
                        )}

                        {submitted ? (
                            <div className="bg-brand-950 border border-teal-400/40 rounded-xl p-8 text-center">
                                <div className="w-14 h-14 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-400/40">
                                    <CheckCircle2 className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Training Enquiry Received</h3>
                                <p className="text-sm text-slate-300 mb-6 font-light">
                                    Thank you for reaching out. Our institutional training coordinator will review your syllabus and schedule requirements and contact you promptly.
                                </p>
                                <div className="flex justify-center gap-3">
                                    <Button
                                        variant="outline"
                                        onClick={() => setSubmitted(false)}
                                        className="px-6 py-2.5 text-xs uppercase tracking-wider"
                                    >
                                        Submit Another Enquiry
                                    </Button>
                                    <a
                                        href={getWhatsAppUrl("college-training")}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        Message on WhatsApp
                                    </a>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="collegeName" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            College Name *
                                        </label>
                                        <input
                                            id="collegeName"
                                            name="collegeName"
                                            type="text"
                                            required
                                            placeholder="e.g. ABC Institute of Technology"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contactPerson" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Contact Person *
                                        </label>
                                        <input
                                            id="contactPerson"
                                            name="contactPerson"
                                            type="text"
                                            required
                                            placeholder="e.g. Dr. Karthik / Prof. Priya"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="designation" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Designation *
                                        </label>
                                        <input
                                            id="designation"
                                            name="designation"
                                            type="text"
                                            required
                                            placeholder="e.g. HOD / Principal / Placement Officer"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="department" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Department *
                                        </label>
                                        <input
                                            id="department"
                                            name="department"
                                            type="text"
                                            required
                                            placeholder="e.g. CSE / IT / AI&DS / BCA / T&P Cell"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Email *
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            placeholder="hod@college.edu.in"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            placeholder="+91 98765 43210"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="program" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Training Program Required *
                                        </label>
                                        <select
                                            id="program"
                                            name="program"
                                            required
                                            value={selectedProgram}
                                            onChange={(e) => setSelectedProgram(e.target.value)}
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        >
                                            {COLLEGE_TRAINING_PROGRAMS.map((p) => (
                                                <option key={p.id} value={p.title}>{p.title}</option>
                                            ))}
                                            <option value="Workshops, Skill Development & FDPs">Workshops, Skill Development &amp; FDPs</option>
                                            <option value="Custom Multi-Department Program">Custom Multi-Department Program</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="studentCount" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Number of Students *
                                        </label>
                                        <input
                                            id="studentCount"
                                            name="studentCount"
                                            type="text"
                                            required
                                            placeholder="e.g. 120 Students (2 Batches)"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                    <div>
                                        <label htmlFor="duration" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Preferred Duration *
                                        </label>
                                        <select
                                            id="duration"
                                            name="duration"
                                            required
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        >
                                            {TRAINING_FORMATS.map((fmt, i) => (
                                                <option key={i} value={fmt.title}>{fmt.title}</option>
                                            ))}
                                            <option value="Custom Schedule">Custom Duration</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="dates" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Preferred Training Dates *
                                        </label>
                                        <input
                                            id="dates"
                                            name="dates"
                                            type="text"
                                            required
                                            placeholder="e.g. Next month / Odd Sem"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="deliveryMode" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                            Online or Offline *
                                        </label>
                                        <select
                                            id="deliveryMode"
                                            name="deliveryMode"
                                            required
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        >
                                            <option value="Offline (On-Campus)">Offline (On-Campus)</option>
                                            <option value="Online (Live Interactive)">Online (Live Interactive)</option>
                                            <option value="Hybrid">Hybrid (On-Campus + Online)</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Message / Academic Syllabus Notes
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        placeholder="Share student year/semester, lab infrastructure availability, specific topics, or customization goals..."
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                    <Button
                                        type="submit"
                                        disabled={submitting}
                                        variant="secondary"
                                        className="flex-1 py-4 text-xs uppercase tracking-wider"
                                    >
                                        <Send className="w-4 h-4 mr-2" />
                                        {submitting ? "Submitting Enquiry..." : "Submit Training Enquiry"}
                                    </Button>
                                    <a
                                        href={getWhatsAppUrl("college-training", selectedProgram)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        WhatsApp Enquiry
                                    </a>
                                </div>
                                <p className="text-[11px] text-slate-400 text-center pt-1 font-light">
                                    Direct Email: {CONTACT_INFO.email} • Phone: {CONTACT_INFO.phoneDisplay}
                                </p>
                            </form>
                        )}
                </div>
            </div>
        </section>
    );
}

export default function CollegeTrainingPage() {
    return (
        <div className="bg-brand-950 text-white min-h-screen pt-12">
            {/* Main College Programs & 7 Formats */}
            <CollegeTrainingSection isStandalonePage={true} />

            {/* Institutional Programs Highlights (FDPs, Workshops, Skill Programs) */}
            <section className="py-20 bg-brand-950 border-b border-white/10 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-7 backdrop-blur-md">
                            <GraduationCap className="w-7 h-7 text-teal-400 mb-4" />
                            <h2 className="text-lg font-bold text-white mb-2">Engineering &amp; Arts Colleges</h2>
                            <p className="text-xs sm:text-sm text-slate-300/85 font-light leading-relaxed">
                                Practical programming tracks tailored for CSE, IT, AI &amp; DS, ECE, BCA, B.Sc Computer Science, MCA, and M.Sc departments.
                            </p>
                        </div>
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-7 backdrop-blur-md">
                            <Sparkles className="w-7 h-7 text-blue-400 mb-4" />
                            <h2 className="text-lg font-bold text-white mb-2">Workshops &amp; Project-Based Learning</h2>
                            <p className="text-xs sm:text-sm text-slate-300/85 font-light leading-relaxed">
                                Short-term intensive workshops, emerging Generative AI hands-on labs, and guided mini-project implementation sessions.
                            </p>
                        </div>
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-7 backdrop-blur-md">
                            <BookOpen className="w-7 h-7 text-accent-400 mb-4" />
                            <h2 className="text-lg font-bold text-white mb-2">Faculty Development Programs (FDPs)</h2>
                            <p className="text-xs sm:text-sm text-slate-300/85 font-light leading-relaxed">
                                Collaborative upskilling workshops empowering college faculty with current full-stack, AI, and productivity workflows where applicable.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Aspire Info */}
            <Features />

            {/* Dedicated College Partnership Enquiry Form */}
            <Suspense fallback={<div className="py-24 text-center text-sm text-slate-400">Loading enquiry form...</div>}>
                <CollegeTrainingEnquiryForm />
            </Suspense>
        </div>
    );
}
