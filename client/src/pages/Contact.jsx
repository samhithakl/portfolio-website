import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, send to backend
    console.log('Form data:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen p-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">Contact Me</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-700">
            <h2 className="text-2xl font-bold text-white mb-6">Get In Touch</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">Email</h3>
                <p className="text-slate-300">samhithamoudgalya07@gmail.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">Phone</h3>
                <p className="text-slate-300">8618007787</p>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">Location</h3>
                <p className="text-slate-300">Bengaluru , Karnataka</p>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-400 mb-4">Social Links</h3>
                <div className="flex gap-4 flex-wrap">
                  <a href="https://linkedin.com/in/samhithakl" className="text-slate-400 hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href="https://github.com/samhithakl" className="text-slate-400 hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href="https://twitter.com/samhithakl" className="text-slate-400 hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
                    Twitter
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-700">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-4xl text-green-500 mb-4">✓</div>
                <p className="text-lg text-slate-300">Thank you for your message! I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="Subject"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="Your message..."
                  />
                </div>
                <button type="submit" className="w-full px-8 py-3 bg-cyan-500 hover:bg-cyan-500text-white rounded-lg font-semibold transition duration-300">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
