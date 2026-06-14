import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { userAPI } from '../utils/api';

export default function Navigation() {

  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();


  useEffect(() => {

    const userId = localStorage.getItem('userId');

    if (userId) {
      userAPI.getById(userId)
        .then(res => setUser(res.data))
        .catch(err => console.log(err));
    }

  }, []);




  const navItems = [

    { label: 'About', path: '/about', icon: '👤' },
    { label: 'Resume', path: '/resume', icon: '📄' },
    { label: 'Portfolio', path: '/projects', icon: '🎯' },
    { label: 'Achievements', path: '/achievements', icon: '🏆' },
    { label: 'Contact', path: '/contact', icon: '💬' },

  ];



  const isActive = (path) => location.pathname === path;



  return (

    <>


      {/* Desktop Sidebar */}

      <aside className="
        hidden md:flex fixed left-0 top-0 h-screen w-72 
        bg-black text-white flex-col p-6 
        shadow-2xl overflow-y-auto z-40 
        border-r border-zinc-700
      ">


        <div className="text-center mb-10">


          <img
            src="/images/profile_image.png"
            alt="Samhitha K L"
            className="
              w-36 h-36 mx-auto rounded-full 
              object-cover border-4 border-cyan-500 
              shadow-xl mb-5
            "
          />



          <Link
            to="/"
            className="
              text-2xl font-bold text-white 
              hover:text-cyan-400 transition block
            "
          >
            Samhitha K L
          </Link>



          <p className="text-cyan-400 font-semibold text-sm mt-2">

            Engineering Undergraduate at BIT

          </p>


        </div>






        <nav className="space-y-2 flex-1">


          {navItems.map((item)=>(


            <Link

              key={item.path}

              to={item.path}

              className={`
                block px-4 py-3 rounded-lg 
                transition duration-300 
                flex items-center gap-3 
                text-base font-medium

                ${
                  isActive(item.path)

                  ? 
                  'bg-cyan-500 text-white shadow-lg'

                  :

                  'text-slate-300 hover:bg-zinc-900 hover:text-cyan-400'
                }
              `}

            >


              <span className="text-lg">

                {item.icon}

              </span>


              <span>

                {item.label}

              </span>


            </Link>


          ))}


        </nav>






        <div className="pt-6 border-t border-zinc-700">


        </div>




      </aside>








      {/* Mobile Header */}


      <header 
        className="
          md:hidden bg-black text-white 
          sticky top-0 z-50 shadow-xl 
          border-b border-zinc-700
        "
      >


        <div className="flex justify-between items-center p-4">


          <Link
            to="/"
            className="text-xl font-bold text-cyan-400"
          >

            Portfolio

          </Link>




          <button

            className="text-white text-2xl"

            onClick={()=>setIsMenuOpen(!isMenuOpen)}

          >

            {isMenuOpen ? '✕' : '☰'}

          </button>


        </div>






        {isMenuOpen && (


          <nav 
            className="
              bg-zinc-900 px-4 pb-4 
              space-y-2 border-t border-zinc-700
            "
          >



            {navItems.map((item)=>(


              <Link

                key={item.path}

                to={item.path}

                onClick={()=>setIsMenuOpen(false)}

                className={`
                  block px-4 py-2 rounded-lg transition

                  ${
                    isActive(item.path)

                    ?

                    'bg-cyan-500 text-white'

                    :

                    'text-slate-300 hover:bg-zinc-800 hover:text-cyan-400'
                  }
                `}

              >

                <span className="mr-2">

                  {item.icon}

                </span>


                {item.label}


              </Link>


            ))}






            <Link

              to="/contact"

              onClick={()=>setIsMenuOpen(false)}

              className="
                block px-4 py-2 rounded-lg 
                bg-cyan-500 text-white 
                font-semibold text-center
              "

            >

              Show Contacts

            </Link>




          </nav>


        )}



      </header>







      {/* Desktop Content Space */}

      <main className="md:ml-72" />


    </>

  );

}