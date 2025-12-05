
import React from 'react'
// import mobileDevices from "../assets/Images/IP17PROSILVER.png"
// import audioDevices from "../assets/Images/headset1.jpg"
// import computers from "../assets/Images/macbook1.png"
// import smartwatch from "../assets/Images/daniel-smartwatch3-unsplash.jpg"
// import homeAppliances from "../assets/Images/smarttv.jpg"
const Gadgets = () => {
  return (
    <section id='gadgets' className='p-5'>
        <h1 className='text-2xl font-bold'>Recommended</h1>
        <div className='flex items-center justify-center gap-4 p-8'>
            <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <img src={""} alt="" srcset="" className="rounded-full w-25 h-25 shadow-sm" />
                <h2 className="text-lg font-semibold text-gray-800">Mobile Devices</h2>
            </div>

            <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <img src={""} alt="" srcset="" className="rounded-full w-25 h-25 shadow-sm"/>
                <h2 className="text-lg font-semibold text-gray-800">Audio Devices</h2>
            </div>
            <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <img src={""} srcset="" className="rounded-full w-25 h-25 shadow-sm"/>
                <h2 className="text-lg font-semibold text-gray-800">Computer & tablets</h2>
            </div>
            <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <img src={""} srcset="" className="rounded-full w-25 h-25 shadow-sm"/>
                <h2 className="text-lg font-semibold text-gray-800">Smartwatch</h2>
            </div>
            <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <img src={""} alt="" srcset="" className="rounded-full w-25 h-25 shadow-sm"/>
                <h2 className="text-lg font-semibold text-gray-800">Home Appliances</h2>
            </div>
        </div>
    </section>
  )
}

export default Gadgets
