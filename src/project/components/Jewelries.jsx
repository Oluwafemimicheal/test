import React from 'react'
// import wristwatch from "../assets/Images/leatherwatch.jpg"
// import ring from "../assets/Images/ring.jpg"
// import bracelet from "../assets/Images/bracelet.jpg"
// import earring from "../assets/Images/earrings.jpeg"
// import necklace from "../assets/Images/neckpiec.jpeg"

const Jewelries = () => {
  return (
    <section id='jewelries' className='flex items-center justify-center gap-4 p-5'>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Wristwatch</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Ring</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer"> 
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Bracelet</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Earring</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Necklace</h2>
        </div>
    </section>
  )
}

export default Jewelries