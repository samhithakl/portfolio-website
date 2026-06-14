import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-slate-200 md:ml-100 border-t border-zinc-700">
      <div className="px-6 py-12 md:px-10 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-zinc-800 rounded-lg p-8 border border-slate-400 shadow-lg mx-4 md:mx-4 lg:mx-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Quick Links Section */}
              <div className="text-center">
                <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
                <ul className="text-slate-300 space-y-3">
                  <li>
                    <a href="/" className="hover:text-cyan-400 transition duration-300">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/projects" className="hover:text-cyan-400 transition duration-300">
                      Portfolio
                    </a>
                  </li>
                  <li>
                    <a href="/achievements" className="hover:text-cyan-400 transition duration-300">
                      Achievements
                    </a>
                  </li>
                </ul>
              </div>

              {/* Connect Section */}
              <div className="text-center">
                <h3 className="text-white text-lg font-bold mb-4">Connect</h3>
                <div className="flex flex-col space-y-3">
                  <a
                    href="https://linkedin.com/in/samhithakl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-cyan-400 transition duration-300"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/samhithakl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-cyan-400 transition duration-300"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://twitter.com/samhithakl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-cyan-400 transition duration-300"
                  >
                    Twitter
                  </a>
                </div>
              </div>

              {/* About Section */}
              <div className="text-center">
                <h3 className="text-white text-lg font-bold mb-4">About</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  A comprehensive portfolio showcasing projects, skills, and achievements with professional design.
                </p>
              </div>
            </div>

            {/* Divider */}
            {/* <div className="border-t border-zinc-700 mt-8 pt-6 text-center">
              <p className="text-sm text-slate-400">
                © 2026 All Rights Reserved. Built with React & Tailwind CSS.
              </p>
            </div> */}
          </div>
        </div>
      </div>
     </footer>
  );
}
