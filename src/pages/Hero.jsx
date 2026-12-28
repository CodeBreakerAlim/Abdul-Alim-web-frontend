
import React from 'react'
import alim_presentation from '../assets/alim_presentation.png'
import { TypeAnimation } from 'react-type-animation'

function Hero() {
  return (
    <div className="bg-linear-to-r from-blue-500 to-orange-400">

      <section className="mx-auto py-8 min-h-[80vh] max-w-7xl gap-6 px-10">

        <div className="flex flex-col md:flex-row justify-center">

          {/* Left Side */}
          <div>

            {/* Intro Auto Typing */}
            <p className="text-lg font-medium text-orange-700">
              <TypeAnimation
                sequence={[
                  "Hi, I'm Abdul Alim, a full-stack web developer",
                  1500,
                ]}
                speed={50}
                cursor={true}
              />
            </p>

            {/* Heading Auto Typing */}
            <h1 className="max-w-3xl font-serif font-semibold text-slate-900 text-4xl md:text-7xl">

              <TypeAnimation
                sequence={[
                  'I build fast, modern web apps that bring you more clients.',
                  2500,
                  'I create responsive websites for businesses.',
                  2500,
                  'I turn your ideas into digital solutions.',
                  2500,
                ]}
                speed={25}
                deletionSpeed={20}
                repeat={Infinity}
                cursor={true}
              />

            </h1>

            {/* Description Auto Typing */}
            <div className="max-w-xl mt-5 text-lg text-slate-600 min-h-20">

              <TypeAnimation
                sequence={[
                  'I design and build websites and web apps for businesses, from idea to launch.',
                  2500,
                  'I create modern and user-friendly web applications.',
                  2500,
                  'I help businesses grow with digital solutions.',
                  2500,
                ]}
                speed={25}
                deletionSpeed={20}
                repeat={Infinity}
                cursor={true}
              />

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-5">

              <a
                href="#contact"
                className="rounded-lg bg-linear-to-r from-indigo-500 to-pink-500 px-8 py-4 font-semibold text-white hover:-translate-y-0.5"
              >
                Get a free consultation
              </a>

              <a
                href="#portfolio"
                className="rounded-lg border border-slate-300 px-8 py-4 font-semibold text-slate-800 hover:border-indigo-500 hover:text-indigo-500"
              >
                See my work
              </a>

            </div>

          </div>

          {/* Right Side Image */}
          <div className="flex flex-col items-center mt-6 gap-4">

            <div className="h-120 w-70 overflow-hidden border-indigo-500 p-1">
              <img
                src={alim_presentation}
                alt="Abdul Alim"
                className="h-full w-full rounded-xl object-cover"
              />
            </div>

            <h2 className="text-center text-2xl font-semibold text-slate-900">
              Md. Abdul Alim
            </h2>

            <p className="text-center text-slate-500">
              Full-stack Web Developer
            </p>

          </div>

        </div>

        {/* Experience Counter */}
        <div className="flex md:ml-18 gap-4 mt-7 bg-blue-300 rounded min-w-80 max-w-100 p-3">

          <div className="border-r-2 px-2 py-1">
            <h1 className="text-amber-600 text-3xl">5+</h1>
            <h1>Experiences</h1>
          </div>

          <div className="border-r-2 px-2 py-1">
            <h1 className="text-amber-600 text-3xl">20+</h1>
            <h1>Project done</h1>
          </div>

          <div className="px-2 py-1">
            <h1 className="text-amber-600 text-3xl">80+</h1>
            <h1>Happy Clients</h1>
          </div>

        </div>

      </section>

    </div>
  )
}

export default Hero
