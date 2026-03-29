import React from 'react';
import { NavLink, useNavigate } from "react-router-dom";
import { Search, UserRoundPen, Heart, ShoppingBag } from 'lucide-react';

export default function MyntraHeader() {
  const navigate = useNavigate();
  return (
    <div className="w-screen h-20 bg-white shadow-sm flex items-center fixed z-50 px-10">
      <div className="flex items-center ">
        <img src="myntralogo.png" alt="logo" />
      </div>
      <div className="flex gap-6 font-semibold">
        <nav className="flex gap-2.5 mt-3">
          <ul className="flex flex-row gap-3">
            <li className="relative group py-6 cursor-pointer">
              MEN
              <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-xl p-6 w-[900px] z-50 ">
                <div className="w-1/3">
                  <div className="mb-2 text-pink-700 ">
                    <h6 className="mb-2 text-pink-700 ">Topwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm ">
                     <li className="hover:text-black cursor-pointer text-gray-800 ">
  <NavLink
    to="mentshirt"
    className="pl-0  no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    T-Shirts
  </NavLink>
</li>

 <li className="hover:text-black cursor-pointer"><NavLink
    to="mentshirt"
    className="no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    Casual Shirts
  </NavLink></li>
                      <li className="hover:text-black cursor-pointer"><NavLink
    to="mentshirt"
    className="no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    Formal Shirts
  </NavLink></li>
                      <li className="hover:text-black cursor-pointer"><NavLink
    to="mentshirt"
    className="no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    SweatShirts
  </NavLink></li>
                    </ul>
                  </div>
                  <div className="ml-0 mb-2 text-pink-700">
                    <h6 className="mb-2 text-pink-700">Indian and Festive Wear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>Kurta</li>
                      <li>Sherwani</li>
                      <li>Nehru Jacket</li>
                      <li>Dhoti</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Bottomwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer"><NavLink
    to="mentshirt"
    className="no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    Jeans
  </NavLink></li>
                      <li className="hover:text-black cursor-pointer"><NavLink
    to="mentshirt"
    className="no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    Trousers
  </NavLink></li>
                      <li className="hover:text-black cursor-pointer"><NavLink
    to="mentshirt"
    className="no-underline text-gray-800 hover:text-black active:text-black focus:text-black visited:text-gray-800"
    style={{ all: "unset", cursor: "pointer", color: "inherit" }}
  >
    Shorts
  </NavLink></li>
                    </ul>
                  </div>
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Sleepwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Boxers</li>
                      <li className="hover:text-black cursor-pointer">Vests</li>
                      <li className="hover:text-black cursor-pointer">Thermals</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Footwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Casual Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sport Shoes</li>
                      <li className="hover:text-black cursor-pointer">Formal Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sneakers</li>
                      <li className="hover:text-black cursor-pointer">Flip Flops</li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="relative group py-6 cursor-pointer">
              WOMEN
              <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-xl p-6 w-[900px] z-50 ">
                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="mb-2 text-pink-700">Topwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">T-Shirts</li>
                      <li className="hover:text-black cursor-pointer">Casual Shirts</li>
                      <li className="hover:text-black cursor-pointer">Formal Shirts</li>
                      <li className="hover:text-black cursor-pointer">Sweatshirts</li>
                    </ul>
                  </div>
                  <div className="ml-0 mb-2 text-pink-700">
                    <h6 className="mb-2 text-pink-700">Indian and Festive Wear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>Kurti</li>
                      <li>Lehnga</li>
                      <li>Saari</li>
                      <li>Suit</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Bottomwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Jeans</li>
                      <li className="hover:text-black cursor-pointer">Trousers</li>
                      <li className="hover:text-black cursor-pointer">Shorts</li>
                    </ul>
                  </div>
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Sleepwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">CO-ord</li>
                      <li className="hover:text-black cursor-pointer">Night Suit</li>
                      <li className="hover:text-black cursor-pointer">Shorts</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Footwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Chelsea Boots</li>
                      <li className="hover:text-black cursor-pointer">Sport Shoes</li>
                      <li className="hover:text-black cursor-pointer">Formal Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sneakers</li>
                      <li className="hover:text-black cursor-pointer">Flip Flops</li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="relative group py-6 cursor-pointer hover:border-b-pink-700">
              KIDS
              <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-xl p-6 w-[900px] z-50 ">
                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700 '>
                    <h6 className="mb-2 text-pink-700">Topwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">T-Shirts</li>
                      <li className="hover:text-black cursor-pointer">Casual Shirts</li>
                      <li className="hover:text-black cursor-pointer">Formal Shirts</li>
                      <li className="hover:text-black cursor-pointer">Sweatshirts</li>
                    </ul>
                  </div>
                  <div className="ml-0  mb-2 text-pink-700">
                    <h6 className="mb-2 text-pink-700">Indian and Festive Wear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>Kurta</li>
                      <li>Sherwani</li>
                      <li>Nehru Jacket</li>
                      <li>Dhoti</li>
                      <li>Lhenga</li>
                      <li>Gowns</li>
                      <li>Suit</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Bottomwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Jeans</li>
                      <li className="hover:text-black cursor-pointer">Trousers</li>
                      <li className="hover:text-black cursor-pointer">Shorts</li>
                    </ul>
                  </div>
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Sleepwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Co-ord Set</li>
                      <li className="hover:text-black cursor-pointer">Vests</li>
                      <li className="hover:text-black cursor-pointer">Thermals</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Footwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Casual Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sport Shoes</li>
                      <li className="hover:text-black cursor-pointer">Formal Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sneakers</li>
                      <li className="hover:text-black cursor-pointer">Flip Flops</li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            
            <li className="relative group py-6 cursor-pointer">
              HOME
              <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-xl p-6 w-[900px] z-50 ">
                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="mb-2 text-pink-700">Furniture</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Bed SHeets</li>
                      <li className="hover:text-black cursor-pointer">Sofa Covers</li>
                      <li className="hover:text-black cursor-pointer">Time Piece</li>
                      <li className="hover:text-black cursor-pointer">Table Cover</li>
                    </ul>
                  </div>
                  <div className="ml-0  mb-2 text-pink-700">
                    <h6 className="mb-2 text-pink-700">Flooring</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>Carpet</li>
                      <li>Floor Mat</li>
                      <li>Nehru Jacket</li>
                      <li>Door Mat</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Bath</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Bath Towels</li>
                      <li className="hover:text-black cursor-pointer">Bath RUgs</li>
                      <li className="hover:text-black cursor-pointer">Bath Robes</li>
                    </ul>
                  </div>
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Sleepwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Co-ord Set</li>
                      <li className="hover:text-black cursor-pointer">Vests</li>
                      <li className="hover:text-black cursor-pointer">Thermals</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Lamps & Lighting</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Floor Lamp</li>
                      <li className="hover:text-black cursor-pointer">Ceiling Lamp</li>
                      <li className="hover:text-black cursor-pointer">Table Lamp</li>
                      <li className="hover:text-black cursor-pointer">Wall Lamp</li>
                      <li className="hover:text-black cursor-pointer">String Lamp</li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="relative group py-6 cursor-pointer">
              GENZ
              <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-xl p-6 w-[900px] z-50 ">
                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="mb-2 text-pink-700">Topwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">T-Shirts</li>
                      <li className="hover:text-black cursor-pointer">Casual Shirts</li>
                      <li className="hover:text-black cursor-pointer">Formal Shirts</li>
                      <li className="hover:text-black cursor-pointer">Sweatshirts</li>
                    </ul>
                  </div>
                  <div className="ml-0  mb-2 text-pink-700">
                    <h6 className="mb-2 text-pink-700">Indian and Festive Wear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>Kurta</li>
                      <li>Sherwani</li>
                      <li>Nehru Jacket</li>
                      <li>Dhoti</li>
                      <li>Lhenga</li>
                      <li>Gowns</li>
                      <li>Suit</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Bottomwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Jeans</li>
                      <li className="hover:text-black cursor-pointer">Trousers</li>
                      <li className="hover:text-black cursor-pointer">Shorts</li>
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-bold mb-2 text-orange-600">Sleepwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Co-ord Set</li>
                      <li className="hover:text-black cursor-pointer">Vests</li>
                      <li className="hover:text-black cursor-pointer">Thermals</li>
                    </ul>
                  </div>
                </div>

                <div className="w-1/3">
                  <div  className='mb-2 text-pink-700'>
                    <h6 className="font-bold mb-2 text-orange-600">Footwear</h6>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li className="hover:text-black cursor-pointer">Casual Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sport Shoes</li>
                      <li className="hover:text-black cursor-pointer">Formal Shoes</li>
                      <li className="hover:text-black cursor-pointer">Sneakers</li>
                      <li className="hover:text-black cursor-pointer">Flip Flops</li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="relative group py-6 cursor-pointer">
              STUDIO
              <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-xl p-6  z-50 ">
                <div className="w-[350px]">
  <img src='abcd.png' style={{width:"350px", height:"288px"}}/>
</div>

                  </div>
                  </li>
          </ul>
        </nav>
      </div>
      <div className="ml-48 pr-20 bg-gray-100 flex items-center px-3 w-96">
        <Search className="text-gray-500" size={20} />
        <input
          type="text"
          placeholder="Search for products, brands and more"
          className="bg-gray-100 w-full h-10 pl-3 outline-none"
        />
      </div>
      <div className="ml-5 flex gap-3 text-sm ">
        <ul className='flex flex-row gap-4'>
          <li className="relative group py-6 cursor-pointer mt-4">
        <button className="flex flex-col items-center ">
          <UserRoundPen />
          Profile
        </button>
        <div className="absolute -left-12 top-full hidden group-hover:flex bg-white shadow-xl p-6 w-[250px] z-50 mt-0 h-[170px] rounded">
          <div className='rounded-3xl'> 
            <div className=''>
             <h6>Welcome</h6>
             <p>To access account and manage orders</p>
             <button className="text-pink-700 border-2 border-gray-300 px-4 py-2 rounded-lg hover:border-pink-700 transition-colors duration-300" onClick={()=>navigate("/login")}>Login/Signup</button>
            </div>
          </div>
        </div>
        </li>
         <li className="relative group py-6 cursor-pointer mt-4">
        <button className="flex flex-col items-center" onClick={()=>{navigate("/wishlist")}}>
          <Heart />
          Wishlist
        </button>
        </li>
        <li className="relative group py-6 cursor-pointer mt-4">
        <button className="flex flex-col items-center"  onClick={()=>{navigate("/cart")}}>
          <ShoppingBag />
          Cart
        </button>
        </li>
        </ul>
      </div>
    </div>
  );
}
