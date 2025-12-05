// import logo from '../assets/Images/alixpressLogo.jpg'

const Navbar = () => { 

  return (
    <div className="fixed z-50 top-0 left-0 bg-white w-full flex flex-col px-12 py-4.5 gap-">
        <div className='flex justify-between items-center'>
            <div className='w-35 items-center justify-center'>
                <a href="/">
                   <img src={""} alt="" srcset="" className='' />
                </a>
            </div>
            <div className='flex gap-5'>
                <input type="text" className='border rounded-4xl p-1.5 w-4xl' />
                <div className='flex gap-3'>
                    <i class="ri-qr-code-line text-2xl"></i>
                    <i class="ri-user-line text-2xl"></i>
                    <i class="ri-shopping-cart-line text-2xl"></i>  
                </div>
            </div>
        </div>

        
        <div className="flex pt-5">
            <div className="flex gap-48">
                <div className="flex gap-2">
                    <h2 className="text-lg font-semibold">All Categories</h2>
                    <i class="ri-menu-line text-2xl cursor-pointer" ></i>
                </div>
                <ul className="flex gap-28 list-none">
                    <li><a href="#deals" className="text-lg">Deals</a></li>
                    <li><a href="#gadgets" className="text-lg">Gadgets</a></li>
                    <li><a href="#jewelries" className="text-lg">Jewelries</a></li>
                    <li><a href="#clothes" className="text-lg">Clothes</a></li>
                    <li><a href="#" className="text-lg">Others</a></li>
                </ul>
            </div>
        </div>
    </div>    
  )
}

export default Navbar