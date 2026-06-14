import React, { useState, useEffect } from 'react';
import { activityAPI } from '../utils/api';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      activityAPI.getByUserId(userId)
        .then(res => setActivities(res.data))
        .catch(err => console.log(err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const categories = ['club', 'event', 'certification', 'volunteering', 'hobby', 'other'];

  return (
    <div className="min-h-screen p-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">Extracurricular Activities</h1>

        {loading ? (
          <div className="text-center text-slate-300">Loading...</div>
        ) : activities.length > 0 ? (
          <div className="space-y-12">
            {categories.map((category) => {
              const categoryActivities = activities.filter(a => a.category === category);
              if (categoryActivities.length === 0) return null;

              return (
                <div key={category}>
                  <h2 className="text-2xl font-bold text-white mb-6 capitalize">
                    {category.replace('-', ' ')}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {categoryActivities.map((activity) => (
                      <div key={activity._id} className="bg-zinc-900 rounded-xl shadow-lg border border-zinc-700 hover:border-cyan-500 transition overflow-hidden">
                        {activity.image && (
                          <div className="w-full h-48 bg-zinc-800 rounded-t-xl overflow-hidden flex items-center justify-center">
                            <img src={activity.image} alt={activity.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-white mb-2">{activity.title}</h3>
                          {activity.organization && (
                            <p className="text-cyan-400 font-semibold mb-2">{activity.organization}</p>
                          )}
                          <p className="text-slate-300 mb-4">{activity.description}</p>
                          {activity.startDate && (
                            <p className="text-sm text-slate-500 mb-4">
                              {new Date(activity.startDate).toLocaleDateString()} - {activity.endDate ? new Date(activity.endDate).toLocaleDateString() : 'Ongoing'}
                            </p>
                          )}
                          {activity.link && (
                            <a href={activity.link} target="_blank" rel="noreferrer" className="inline-block px-4 py-2 bg-cyan-500 hover:bg-cyan-500text-white text-sm rounded-lg font-semibold transition">
                              Learn More
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-slate-400 bg-zinc-900 rounded-xl p-8 border border-zinc-700">
            <p>No activities available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
