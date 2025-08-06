import React, { useState } from 'react'
import RevealOnScroll from '../RevealOnScroll'
import emailjs from 'emailjs-com'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    })

    const SERVICE_ID = import.meta.env.VITE_SERVICE_ID
    const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID
    const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            SERVICE_ID,
            TEMPLATE_ID,
            e.target,
            PUBLIC_KEY
        ).then(() => {
            alert("Message Sent!");
            setFormData({ name: "", email: "", message: "" })
        }).catch(() => alert("Oops something went wrong please try again"));
    };

    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-10 sm:py-16 md:py-20">
            <RevealOnScroll>
                <div className="px-2 sm:px-4 w-full max-w-full sm:max-w-xl mx-auto bg-gradient-to-br from-white/5 via-violet-900/10 to-black/60 rounded-none sm:rounded-2xl shadow-2xl border border-white/10 backdrop-blur-md">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-violet-700 via-purple-400 to-violet-300 bg-clip-text text-transparent text-center tracking-tight drop-shadow-lg">
                        Contact Me
                    </h2>
                    <p className="text-violet-200 text-center mb-6 sm:mb-10 max-w-full sm:max-w-md mx-auto text-base sm:text-lg">
                        Interested in working together or have a question? Fill out the form below and I’ll get back to you soon.
                    </p>
                    <form action="" className="space-y-5 sm:space-y-7" onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-sm font-medium text-violet-200 pl-1">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                autoComplete="off"
                                placeholder="Your Name"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-white/10 border border-violet-700/30 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-inherit placeholder-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition text-sm sm:text-base"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm font-medium text-violet-200 pl-1">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                autoComplete="off"
                                placeholder="you@email.com"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-white/10 border border-violet-700/30 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-inherit placeholder-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition text-sm sm:text-base"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-sm font-medium text-violet-200 pl-1">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                value={formData.message}
                                placeholder="Type your message here..."
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                rows={5}
                                className="w-full bg-white/10 border border-violet-700/30 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-inherit placeholder-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition resize-none text-sm sm:text-base"
                            />
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 sm:mt-6 gap-3 sm:gap-0">
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-700 hover:to-purple-600 text-white font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-lg shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 text-sm sm:text-base"
                            >
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Send Message
                            </button>
                            <span className="text-xs text-violet-400 opacity-80 text-center sm:text-left">* All fields required</span>
                        </div>
                    </form>
                    <div className="mt-8 sm:mt-10 flex flex-col items-center gap-2">
                        <span className="text-violet-300 text-xs sm:text-sm">Or reach me directly:</span>
                        <div className="flex flex-col xs:flex-row gap-2 xs:gap-4 mt-1 items-center">
                            <a
                                href="mailto:your@email.com"
                                className="text-violet-400 hover:text-violet-200 transition underline underline-offset-2 text-sm"
                            >
                                your@email.com
                            </a>
                            <a
                                href="https://github.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-violet-400 hover:text-violet-200 transition underline underline-offset-2 text-sm"
                            >
                                GitHub
                            </a>
                            <a
                                href="https://linkedin.com/in/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-violet-400 hover:text-violet-200 transition underline underline-offset-2 text-sm"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    )
}

export default Contact