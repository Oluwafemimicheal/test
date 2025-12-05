// import hoodies from "../assets/Images/hoodie.jpg"
// import dresses from "../assets/Images/dress.jpg"
// import skirts from "../assets/Images/jeans-skirt.jpg"
// import gymSuits from "../assets/Images/gym-suit.jpg"
// import scarfs from "../assets/Images/scarf.jpg"


const Clothes = () => {
  return (
    <section id='clothes' className='flex items-center justify-center gap-4 p-5'>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Hoodies</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Gowns</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer"> 
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Skirts</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Gym suits</h2>
        </div>
        <div className="w-[50%] flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
            <img src={""} alt="" className="rounded-full w-25 h-25 shadow-sm"/>
            <h2 className="text-lg font-semibold text-gray-800">Scarfs</h2>
        </div> 
    </section>
  );
}

export default Clothes