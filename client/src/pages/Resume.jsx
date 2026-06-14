import React, { useState, useEffect } from 'react';
import { resumeAPI } from '../utils/api';

export default function Resume() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      resumeAPI.getByUserId(userId)
        .then(res => setResume(res.data))
        .catch(err => console.log(err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen p-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">Resume / CV</h1>

        {loading ? (
          <div className="text-center text-slate-300">Loading...</div>
        ) : resume ? (
          <div className="space-y-12">
            {resume.objective && (
              <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-700">
                <h2 className="text-2xl font-bold text-white mb-4">Objective</h2>
                <p className="text-slate-300">{resume.objective}</p>
              </div>
            )}

            {resume.education && resume.education.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Education</h2>
                <div className="space-y-4">
                  {resume.education.map((edu, idx) => (
                    <div key={idx} className="bg-zinc-900 rounded-xl p-8 border border-zinc-700 hover:border-cyan-500 transition">
                      <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                      <p className="text-cyan-400 font-semibold">{edu.institution}</p>
                      <p className="text-slate-400">
                        {edu.field} {edu.gpa && `• GPA: ${edu.gpa}`}
                      </p>
                      <p className="text-sm text-slate-500 mt-2">
                        {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate && new Date(edu.endDate).getFullYear()}
                      </p>
                      {edu.description && <p className="text-slate-300 mt-2">{edu.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resume.experience && resume.experience.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Experience</h2>
                <div className="space-y-4">
                  {resume.experience.map((exp, idx) => (
                    <div key={idx} className="bg-zinc-900 rounded-xl p-8 border border-zinc-700 hover:border-cyan-500 transition">
                      <h3 className="text-xl font-semibold text-white">{exp.position}</h3>
                      <p className="text-cyan-400 font-semibold">{exp.company}</p>
                      <p className="text-sm text-slate-500 mt-2">
                        {exp.startDate && new Date(exp.startDate).getFullYear()} - {exp.currentlyWorking ? 'Present' : exp.endDate && new Date(exp.endDate).getFullYear()}
                      </p>
                      {exp.description && <p className="text-slate-300 mt-2">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center text-slate-400 bg-zinc-900 rounded-xl p-8 border border-zinc-700">
            <p>No resume information available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
