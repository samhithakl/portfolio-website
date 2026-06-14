import React, { useState, useEffect } from 'react';
import { portfolioAPI } from '../utils/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');

    if (userId) {
      portfolioAPI.getProjectsByUserId(userId)
        .then(res => setProjects(res.data))
        .catch(err => console.log(err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen p-6 bg-black">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-12 text-center">
          Projects & Skills
        </h1>


        {loading ? (

          <div className="text-center text-slate-300">
            Loading...
          </div>


        ) : projects.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project) => (

              <div
                key={project._id}
                className="bg-zinc-900 rounded-xl shadow-lg border border-zinc-700 hover:border-cyan-500 transition overflow-hidden"
              >

                {project.image && (
                  <div className="w-full h-48 bg-zinc-800 rounded-t-xl overflow-hidden flex items-center justify-center">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />

                  </div>
                )}


                <div className="p-6">

                  <h3 className="text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>


                  <p className="text-slate-300 mb-4">
                    {project.description}
                  </p>


                  {project.technologies &&
                    project.technologies.length > 0 && (

                    <div className="mb-6">

                      <p className="text-sm font-semibold text-slate-400 mb-2">
                        Technologies:
                      </p>


                      <div className="flex flex-wrap gap-2">

                        {project.technologies.map((tech, idx) => (

                          <span
                            key={idx}
                            className="bg-cyan-500 text-white text-xs px-3 py-1 rounded-full"
                          >
                            {tech}
                          </span>

                        ))}

                      </div>

                    </div>

                  )}


                  <div className="flex gap-2 flex-wrap">

                    {project.liveLink && (

                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-500text-white text-sm rounded-lg font-semibold transition"
                      >
                        Live
                      </a>

                    )}


                    {project.githubLink && (

                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-zinc-800 hover:bg-slate-600 text-white text-sm rounded-lg font-semibold transition"
                      >
                        GitHub
                      </a>

                    )}

                  </div>

                </div>

              </div>

            ))}

          </div>


        ) : (

          <div className="space-y-8">


            {/* Technical Skills */}

            <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-700">

              <h2 className="text-2xl font-bold text-white mb-4">
                Technical Skills
              </h2>


              <div className="flex flex-wrap gap-2">

                {[
                  "C Programming",
                  "HTML",
                  "Problem Solving",
                  "Electronics Fundamentals"
                ].map((skill, idx) => (

                  <span
                    key={idx}
                    className="bg-cyan-500 text-white text-xs px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>



            {/* Soft Skills */}

            <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-700">

              <h2 className="text-2xl font-bold text-white mb-4">
                Soft Skills
              </h2>


              <div className="flex flex-wrap gap-2">

                {[
                  "Communication",
                  "Teamwork",
                  "Creativity",
                  "Time Management",
                  "Critical Thinking",
                  "Leadership"
                ].map((skill, idx) => (

                  <span
                    key={idx}
                    className="bg-cyan-500 text-white text-xs px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>




            {/* Areas of Interest */}

            <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-700">

              <h2 className="text-2xl font-bold text-white mb-4">
                Areas of Interest
              </h2>


              <div className="flex flex-wrap gap-2">

                {[
                  "Electronics and Communication Engineering",
                  "Programming",
                  "Coding and Software Development",
                  "Technology and Innovation",
                  "Creative Design",
                  "Dancing"
                ].map((area, idx) => (

                  <span
                    key={idx}
                    className="bg-cyan-500 text-white text-xs px-3 py-1 rounded-full"
                  >
                    {area}
                  </span>

                ))}

              </div>

            </div>




            {/* Portfolio Description */}

            <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-700">

              <h3 className="text-xl font-bold text-white mb-2">
                Web development for this digital portfolio
              </h3>


              <p className="text-slate-300 mb-4">
                This digital portfolio was built using React, Tailwind CSS and a Node.js backend to showcase projects, resume and achievements.
              </p>


              <div className="flex gap-2">

                <a
                  href="/"
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-500text-white text-sm rounded-lg font-semibold transition"
                >
                  View
                </a>

              </div>

            </div>


          </div>

        )}

      </div>

    </div>
  );
}