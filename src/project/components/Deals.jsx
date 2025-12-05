import React from 'react'
// import todayDeal1 from '../assets/Images/today-deal1.jpg'
// import todayDeal2 from '../assets/Images/today-deal2.jpg'
// import todayDeal3 from '../assets/Images/today-deal3.jpg'
// import todayDeal4 from '../assets/Images/todays-deal4.jpg'
// import todayDeal5 from '../assets/Images/todays-deal5.jpg'
// import todayDeal6 from '../assets/Images/today-deal6.jpg'

const Deals = () => {
  return (
    <section id='deals' className=' h-screen w-full px-48'>
        <h1 className='text-center py-10 font-bold text-3xl'>Today's deals</h1>
        <div className='flex gap-10 items-center justify-center '>
            <div className='flex flex-col max-w-[580px] mx-auto bg-gray-50 shadow-[0_0_0_2px_rgba(0,0,0,0.10)] text-center'>
                <h2 className='text-center font-bold text-2xl pt-4'>Bundle deals</h2>
                <div className='flex items-center justify-center gap-4 p-4 '>
                    <div className="w-2xl flex flex-col items-center gap-3 p-4 hover:bg-gray-50 hover:shadow-md transition cursor-pointer hover:">
                        <img src={""} alt="" srcset="" className=" w-32 h-32 shadow-sm" />
                        <h2 className='text-md font-semibold'>New LP40 NEW Bluetooth V5.0</h2>
                        <p className='text-red-600 text-lg font-bold'>NGN9,224.26</p>
                        <p className='line-through'>NGN10,500.60</p>
                    </div>
                    <div className="w-2xl flex flex-col items-center gap-3 p-4 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                        <img src={""} alt="" srcset="" className=" w-32 h-32 shadow-sm" />
                        <h2 className="text-md font-semibold">Welding wire adjustable cable</h2>
                        <p className='text-red-600 text-lg font-bold'>NGN12,250.17</p>
                        <p className='line-through'>NGN15,300.20</p>
                    </div>
                    <div className="w-2xl flex flex-col items-center gap-3 p-4 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                        <img src={""} alt="" srcset="" className=" w-32 h-32 shadow-sm" />
                        <h2 className="text-md font-semibold">TPU Transparent Earphone Case</h2>
                        <p className='text-red-600 text-lg font-bold'>NGN15,250.17</p>
                        <p className='line-through'>NGN20,500.10</p>
                    </div>
                </div>
            </div>

            <div className='flex flex-col max-w-[580px] mx-auto bg-gray-50 shadow-[0_0_0_2px_rgba(0,0,0,0.10)] text-center'>
                <h1 className='text-center font-bold text-2xl pt-4 '>Super Deal</h1>
                <div className='flex items-center justify-center gap-4 p-4'>
                    <div className="w-lg flex flex-col items-center gap-3 p-4 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                        <img src={""} alt="" srcset="" className=" w-32 h-32 shadow-sm" />
                        <h2 className="text-md font-semibold">Easy Thread 3D Printer/Scanner</h2>
                        <p className='text-red-600 text-lg font-bold'>NGN105,250.17</p>
                        <p className='line-through'>110,420.05</p>
                    </div>
                    <div className="w-lg flex flex-col items-center gap-3 p-4 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                        <img src={""} alt="" srcset="" className=" w-32 h-32 shadow-sm" />
                        <h2 className="text-md font-semibold">Heated Washable Vest Zones</h2>
                        <p className='text-red-600 text-lg font-bold'>NGN22,750.17</p>
                        <p className='line-through'>24,220.25</p>
                    </div>
                    <div className="w-lg flex flex-col items-center gap-3 p-4 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                        <img src={""} alt="" srcset="" className=" w-32 h-32 shadow-sm" />
                        <h2 className="text-md font-semibold">AULA F75 2.4G Wireless/Bluetooth</h2>
                        <p className='text-red-600 text-lg font-bold'>NGN43,250.17</p>
                        <p className='line-through'>45,750.90</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Deals