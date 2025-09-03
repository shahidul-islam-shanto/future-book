import React from 'react'

const Hero = () => {
  return (
    <>
       <div className="py-10">
        <div className="container-2 bg-nu30 px-10 py-10 rounded-2xl">
          <div className="grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7">
              <h1 className="display-4 mb-6">Books to freshen up your bookshelf</h1>
              <div className="">
                <button className="px-4 py-2 text-nu10 bg-primary rounded-lg">
                  View The List
                </button>
              </div>
            </div>
            <div className="col-span-5">
              <div className="">
                <img className="w-[80%] h-[80%]" src="../../../public/image/hero-img.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero
