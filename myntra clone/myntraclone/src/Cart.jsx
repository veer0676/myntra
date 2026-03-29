import { ShieldCheck } from 'lucide-react';
import Footer from './Footer';
export default function Cart() {
    const cartlist = [
        {
            id: 1,
            brand: "The Roadster Life Co. Men Loose Bootcut Fit Jeans",
            currentprice: "Rs.571",
            actualprice: "Rs.2,599",
            image: "wl1.png",
            discount: "(78% OFF)"
        },
        {
            id: 2,
            brand: "FTX Men Relaxed High-Rise Pleated Korean Pants",
            currentprice: "Rs.441",
            actualprice: "Rs.1633",
            image: "wl2.png",
            discount: "(Rs.1,222 OFF)"
        },
        {
            id: 3,
            brand: "Kook N Keech Oversize Fit Shirt",
            currentprice: "Rs.399",
            actualprice: "Rs.1,299",
            image: "wl3.png",
            discount: "(Rs.900 OFF)"
        },
        {
            id: 4,
            brand: "KRAASA Men Round Toe Casual Chelsea Boots",
            currentprice: "Rs.1,299",
            actualprice: "Rs.1,999",
            image: "wl4.png",
            discount: "(Rs.700 OFF)"
        },
        {
            id: 5,
            brand: "glitchez Check Printed Drop-Shoulder Sleeves Boxy T-shirt",
            currentprice: "Rs.285",
            actualprice: "Rs.1,099",
            image: "wl5.png",
            discount: "(74% OFF)"
        },
        {
            id: 6,
            brand: "glitchez Relaxed Fit Casual Shirt",
            currentprice: "Rs.431",
            actualprice: "Rs.1599",
            image: "wl6.png",
            discount: "(73% OFF)"
        }
    ];
    return (
        <div className="bg-white pb-10">
            <div className="w-screen h-20 bg-white shadow-sm flex items-center pl-10  z-50 ">
                <div className="flex items-center">
                    <img src="myntralogo.png" alt="logo" />
                </div>
                <div className="flex font-semibold gap-0 ml-[30%] ">
                    <span className='text-green-400'>Bag</span>
                    <span>------Address---</span>
                    <span>---Payment</span>
                </div>

                <div className="pl-[30%] text-bold flex flex-row">
                <ShieldCheck />100% Secure
                </div>
            </div>
            <div className='grid grid-cols-2 mt-4 ml-30'>
                <div className=''>
                <div className='flex flex-row'>
                <div className='bg-pink- border-gray-400 border-1 ml-40 pl-2 py-2 pt-2  '>
                  <div className='grid grid-cols-2'>
                   <div className=''>
                    <p className=''>Deliver to :<b>Veer Bathla</b></p>
                    <p className='pt-0'>1800,6th Street,California,USA</p>
                    </div>
                    <div className=' border-pink-500 border-2 rounded-2xl w-[200px] pl-2 py-1 text-pink-500 h-10 mt-3 ml-2 mr-2'>
                        <button className='font-bold'>Change Address</button>
                        </div>
                    </div>
                </div>
                </div>
                <div>
                    {
                       cartlist.map((item) => (
                        <div key={item.id} className='ml-40 mt-4 w-[446px]'>
                            <div className="flex flex-row border-2 border-gray-500">
                                <img src={`/${item.image}`} alt={item.brand} className="w-36 h-42" />

                                <div className="flex flex-col pl-4 pt-4">
                                    <h6>{item.brand}</h6>
                                    <p>{item.currentprice}</p>
                                </div>
                            </div>
                        </div>
                    ))
                    }
                </div>
                </div>
                <div className=" ml-20 w-[370px] bg-white border rounded-lg shadow-sm p-4 text-sm font-sans h-[430px]">
      <div className="flex justify-between items-center border-b pb-3">
        <div className="flex items-center gap-2">
          <span className="text-gray-700 font-medium">Apply Coupons</span>
        </div>
        <button className="border border-pink-500 text-pink-500 px-3 py-1 text-xs rounded hover:bg-pink-50">
          APPLY
        </button>
      </div>
      <div className="py-4 border-b">
        <div className="flex items-center gap-2">
          <input type="checkbox" id="donate" className="accent-pink-500" />
          <label htmlFor="donate" className="font-medium text-gray-700">
            Donate and make a difference
          </label>
        </div>

        <div className="flex gap-3 mt-3">
          {["₹10", "₹20", "₹50", "₹100"].map((amt) => (
            <button
              key={amt}
              className="border rounded-full px-4 py-1 text-gray-700 hover:border-pink-500 hover:text-pink-500 text-xs"
            >
              {amt}
            </button>
          ))}
        </div>

        <button className="text-pink-500 text-xs font-medium mt-2 hover:underline">
          Know More
        </button>
      </div>
      <div className="py-4 border-b">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Price Details (0 Item)</span>
          <span className="text-gray-600">₹0</span>
        </div>
        <div className="flex justify-between font-semibold text-base">
          <span>Total Amount</span>
          <span>₹0</span>
        </div>
      </div>
      <button className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded mt-4">
        PLACE ORDER
      </button>
    </div>
            </div>
        </div>
    );
}