import React, { useEffect, useState } from 'react';
import { userAPI } from '../utils/api';

export default function Home() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const userId = localStorage.getItem('userId');

    if (userId) {
      userAPI.getById(userId)
        .then(res => setUser(res.data))
        .catch(err => console.log(err));
    }

  }, []);



  return (

    <div className="min-h-screen p-6 bg-black">


      {/* Welcome Card */}

      <div className="max-w-4xl mx-auto bg-zinc-900 rounded-2xl shadow-2xl p-10 mb-12 border border-zinc-700">


        <div className="text-center mb-8">


          <img
            src="/images/profile_image.png"
            alt="Samhitha K L"
            className="w-52 h-52 mx-auto rounded-full object-cover border-4 border-cyan-500 shadow-2xl"
          />


        </div>





        <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 text-center">

          {user?.name || 'Samhitha K L'}

        </h1>




        <p className="text-2xl text-cyan-400 font-semibold text-center mb-6">

          {user?.title || 'Engineering Undergraduate at BIT'}

        </p>





        <p className="text-lg text-slate-300 text-center max-w-2xl mx-auto mb-8 leading-relaxed">

          {user?.bio || 
          "Engineering undergraduate focused on Electronics and Communication Engineering, programming, and technology. I enjoy building creative projects and learning new technologies."
          }

        </p>





        <div className="flex gap-4 justify-center flex-wrap">


          <a
            href="/about"
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg font-semibold transition duration-300 transform hover:scale-105"
          >
            Learn About Me
          </a>




          <a
            href="/contact"
            className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-semibold transition duration-300"
          >
            Get In Touch
          </a>


        </div>





        {user && (

          <div className="mt-8 pt-8 border-t border-zinc-700 flex justify-center gap-6 text-slate-300 flex-wrap">


            {user.location && (
              <div>
                📍 {user.location}
              </div>
            )}



            {user.email && (
              <div>
                ✉️ {user.email}
              </div>
            )}




            {user.phone && (
              <div>
                📱 {user.phone}
              </div>
            )}


          </div>

        )}



      </div>








      {/* Services Section */}


      <div className="max-w-4xl mx-auto mb-12">


        <h2 className="text-4xl font-bold text-white mb-8 text-center">

          What I'm Doing

        </h2>





        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">



          <div className="bg-zinc-900 rounded-xl shadow-lg p-8 border border-zinc-700 hover:border-cyan-500 transition">

            <div className="text-5xl mb-4">
              💻
            </div>

            <h3 className="text-xl font-bold text-white mb-3">
              Programming
            </h3>

            <p className="text-slate-300">
              Developing programming skills using C, HTML, and modern technologies.
            </p>

          </div>





          <div className="bg-zinc-900 rounded-xl shadow-lg p-8 border border-zinc-700 hover:border-cyan-500 transition">

            <div className="text-5xl mb-4">
              ⚡
            </div>

            <h3 className="text-xl font-bold text-white mb-3">
              Electronics
            </h3>

            <p className="text-slate-300">
              Exploring electronics fundamentals, digital systems, and communication technologies.
            </p>

          </div>






          <div className="bg-zinc-900 rounded-xl shadow-lg p-8 border border-zinc-700 hover:border-cyan-500 transition">

            <div className="text-5xl mb-4">
              🌐
            </div>

            <h3 className="text-xl font-bold text-white mb-3">
              Web Development
            </h3>

            <p className="text-slate-300">
              Creating responsive and interactive websites using modern web technologies.
            </p>

          </div>






          <div className="bg-zinc-900 rounded-xl shadow-lg p-8 border border-zinc-700 hover:border-cyan-500 transition">

            <div className="text-5xl mb-4">
              🎨
            </div>

            <h3 className="text-xl font-bold text-white mb-3">
              Creative Design
            </h3>

            <p className="text-slate-300">
              Interested in drawing, painting, and creative digital design.
            </p>

          </div>



        </div>


      </div>



    </div>

  );

}