import React from 'react';
// import profileImage from '../images/profile_image.png';

export default function About() {


  const education = [

    {
      degree: "Bachelor of Engineering (B.E.)",
      course: "Electronics and Communication Engineering",
      institute: "Bangalore Institute of Technology",
      year: "2025 - Present",
      icon: "🎓"
    },

    {
      degree: "Pre-University",
      course: "Science (PCMB)",
      institute: "RV PU College",
      year: "2025 - Completed",
      icon: "📖"
    },

    {
      degree: "Secondary School",
      course: "1st-10th Grade",
      institute: "Sri Sai Angels School",
      year: "2023 - Completed",
      icon: "🏫"
    }

  ];


  return (

    <div className="min-h-screen p-3 md:p-5 bg-black">


      <div className="max-w-5xl mx-auto">


        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          About Me
        </h1>



        <div className="space-y-5">



          {/* About Section */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">



            {/* Profile Image */}

            <div className="lg:col-span-1">


              <div className="aspect-square max-w-xs mx-auto rounded-xl overflow-hidden border-4 border-cyan-500 shadow-xl">


                <img
                  src="/images/profile_image.png"
                  alt="Samhitha K L"
                  className="w-full h-full object-cover"
                />


              </div>


            </div>





            {/* About Details */}


            <div className="lg:col-span-2 bg-zinc-900 rounded-xl p-5 border border-zinc-700">


              <h2 className="text-2xl font-bold text-white mb-3">
                Samhitha K L
              </h2>




              <p className="text-base text-cyan-400 font-semibold mb-4">

                Engineering Undergraduate at Bangalore Institute of Technology

              </p>




              <p className="text-slate-300 text-md leading-relaxed mb-5">

                I am a student of Electronics and Communication Engineering at Bangalore Institute of Technology. My career objective is to build a successful career in Electronics and Communication Engineering by continuously improving my technical knowledge, practical skills, and creative abilities while contributing to innovative solutions and technological advancement.

              </p>


            </div>


          </div>







          {/* Education Section */}



          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">



            <div className="lg:col-span-2 space-y-4">



              <h2 className="text-2xl font-bold text-white">
                Education
              </h2>





              {education.map((edu,index)=>(



                <div

                  key={index}

                  className="bg-zinc-900 rounded-lg p-4 border border-zinc-700 hover:border-cyan-500 transition flex justify-between items-start"

                >




                  <div className="flex gap-4">



                    <div className="w-10 h-10 rounded-lg bg-cyan-500 flex items-center justify-center text-lg">

                      {edu.icon}

                    </div>






                    <div>


                      <h3 className="text-lg font-bold text-white">

                        {edu.degree}

                      </h3>




                      <p className="text-sm text-slate-300">

                        {edu.course}

                      </p>




                      <p className="text-sm text-white font-semibold">

                        {edu.institute}

                      </p>



                    </div>



                  </div>





                  <p className="text-xs text-slate-400">

                    {edu.year}

                  </p>



                </div>



              ))}




            </div>



          </div>




        </div>



      </div>



    </div>


  );

}