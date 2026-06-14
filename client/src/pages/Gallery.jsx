import React, { useState, useEffect } from 'react';
import { galleryAPI } from '../utils/api';

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      galleryAPI.getByUserId(userId)
        .then(res => setGallery(res.data))
        .catch(err => console.log(err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen p-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">Gallery</h1>

        {loading ? (
          <div className="text-center text-slate-300">Loading...</div>
        ) : gallery.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gallery.map((item) => (
                <div
                  key={item._id}
                  className="cursor-pointer overflow-hidden rounded-xl h-64 hover:shadow-2xl transition border border-zinc-700 hover:border-cyan-500"
                  onClick={() => setSelectedImage(item)}
                >
                  <div className="w-full h-full bg-zinc-800 flex items-center justify-center relative group">
                    {item.image ? (
                      <>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition duration-300 flex items-center justify-center">
                          <span className="text-white font-semibold text-lg">View</span>
                        </div>
                      </>
                    ) : (
                      <span className="text-slate-400">No Image</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Image Modal */}
            {selectedImage && (
              <div
                className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
                onClick={() => setSelectedImage(null)}
              >
                <div className="bg-zinc-900 rounded-xl p-8 max-w-2xl w-full border border-zinc-700" onClick={e => e.stopPropagation()}>
                  {selectedImage.image && (
                    <img src={selectedImage.image} alt={selectedImage.title} className="w-full rounded-lg mb-6" />
                  )}
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h2>
                  <p className="text-sm text-cyan-400 mb-4 capitalize">Category: {selectedImage.category}</p>
                  <p className="text-slate-300 mb-6">{selectedImage.description}</p>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="px-8 py-3 bg-cyan-500 hover:bg-cyan-500text-white rounded-lg font-semibold transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-slate-400 bg-zinc-900 rounded-xl p-8 border border-zinc-700">
            <p>No gallery items available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
