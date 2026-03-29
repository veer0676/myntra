import Footer from './Footer';
export default function Wishlist() {
    const wishlist1 = [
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
        <div className="bg-white pt-22 gap-2 pb-10">
            <div className='ml-10 flex flex-row items-baseline'>
            <h4 className=''>My Wishlist</h4>
            <p className='ml-3'>6 Items</p>
            </div>
            <div className="grid grid-cols-4 gap-6 ">
                {wishlist1.map((item) => (
                    <div key={item.id} className="mx-10 w-[219px] border-1 text-gray-400 transition-transform duration-500 hover:scale-105 z-10">
                        <img src={item.image} alt={item.brand} className="object-contain hover:transition-transform" />
                        <div className="flex flex-row items-baseline gap-2 pt-2 pl-2 ">
                            <h6 className="font-bold text-base text-black">{item.currentprice}</h6>
                            <p className="line-through text-gray-500 text-sm">{item.actualprice}</p>
                            <p className="text-red-600 font-semibold text-sm">{item.discount}</p>
                        </div>
                        <div className="border-t-1 text-gray-400">
                        <div className="text-pink-600 ">
                            <h6 className="text-center ">Move to bag</h6>
                        </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      
    );
}
