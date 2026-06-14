import React from 'react';

export default function Achievements() {


  const achievements = [

    {
      title: "Yuva AI for All - Course Participation",
      issuer: "NASSCOM FutureSkills Prime & IndiaAI",
      category: "Certification",
      description:
        "Completed the Yuva AI for All course, gaining foundational knowledge about Artificial Intelligence concepts, applications, and its impact on technology.",
      image: "/images/yuva-ai.png",
      date: "12 January 2026"
    },


    {
      title: "Getting Started with Artificial Intelligence",
      issuer: "IBM SkillsBuild",
      category: "Certification",
      description:
        "Successfully completed the IBM SkillsBuild course on Artificial Intelligence fundamentals, understanding AI concepts and real-world applications.",
      image: "/images/ibm-ai.png",
      date: "26 March 2026"
    }

  ];



  return (

    <div className="min-h-screen p-6 bg-black">


      <div className="max-w-6xl mx-auto">


        <h1 className="text-4xl font-bold text-white mb-12 text-center">
          Achievements
        </h1>



        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">



          {achievements.map((achievement,index)=>(


            <div
              key={index}
              className="bg-zinc-900 rounded-xl shadow-lg border border-zinc-700 hover:border-cyan-500 transition overflow-hidden"
            >



              {/* Certificate Image */}

              <div className="w-full h-72 bg-zinc-800 flex items-center justify-center p-3">

  <img
    src={achievement.image}
    alt={achievement.title}
    className="max-w-full max-h-full object-contain rounded-lg"
  />

</div>




              <div className="p-6">


                <h2 className="text-xl font-bold text-white mb-3">

                  {achievement.title}

                </h2>




                <p className="text-cyan-400 font-semibold mb-2">

                  {achievement.issuer}

                </p>




                <span className="inline-block bg-cyan-500 text-white text-xs px-3 py-1 rounded-full mb-4">

                  {achievement.category}

                </span>




                <p className="text-slate-300 mb-4">

                  {achievement.description}

                </p>




                <p className="text-sm text-slate-500">

                  Issued: {achievement.date}

                </p>



              </div>


            </div>


          ))}



        </div>


      </div>


    </div>

  );

}