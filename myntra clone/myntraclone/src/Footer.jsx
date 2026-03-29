import { Facebook,Youtube,Instagram } from "lucide-react";
export default function Footer() {
    return (
        <div className="bg-gray-200 pt-6 mt-0 ">
            <div className="grid grid-cols-4 gap-2 pl-4 pr-4">
                <div>
                    <h5 className="pl-4"> Online Shopping</h5>
                    <ul className="pl-0">
                        <li className=" hover:text-blue-500 cursor-pointer">MEN</li>
                        <li className=" hover:text-blue-500 cursor-pointer">WOMEN</li>
                        <li className=" hover:text-blue-500 cursor-pointer">KIDS</li>
                        <li className=" hover:text-blue-500 cursor-pointer">HOME</li>
                        <li className=" hover:text-blue-500 cursor-pointer">BEAUTY</li>
                        <li className=" hover:text-blue-500 cursor-pointer">GENZ</li>
                        <li className=" hover:text-blue-500 cursor-pointer">GIFT CARDS</li>
                        <li className=" hover:text-blue-500 cursor-pointer">MYNTRA INSIDERS</li>
                        </ul>
                        <ul>
                        <li><h5 className="-pl-4">Useful Links</h5></li>
                        <li className=" hover:text-blue-500 cursor-pointer">Blog</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Carrer</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Site Map</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Corporate Information</li>
                        <li className=" hover:text-blue-500 cursor-pointer">WhiteHat</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Cleartrip</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Myntra GLobal</li>
                    </ul>
                </div>
                <div>
                    <h5>Customer Policies</h5>
                    <ul>
                        <li className=" hover:text-blue-500 cursor-pointer">Contact Us</li>
                        <li className=" hover:text-blue-500 cursor-pointer">FAQ</li>
                        <li className=" hover:text-blue-500 cursor-pointer">T&C</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Terms Of Use</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Track Orders</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Shipping</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Cancellation</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Returns</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Privacy policy</li>
                        <li className=" hover:text-blue-500 cursor-pointer">Grievance Redressal</li>
                    </ul>
                </div>
                <div>
                    <h5>Experience Myntra app on Mobile</h5>
                    <img src="googleplay.png" className="rounded-lg"/><br></br>
                    <img src="applestore.png" className="rounded-lg"/>
                    <h5  className="pt-3">Keep in touch</h5>
                    <div className="flex flex-row gap-3 items-center w-28 h-18 transition-colors mt-0">
  <Facebook className="w-6 h-6 text-gray-700 hover:text-blue-600 transition-colors  " />
  <Instagram className="w-6 h-6 text-gray-700 hover:text-pink-500 transition-colors pt-0" />
  <Youtube className="w-6 h-6 text-gray-700 hover:text-red-600 transition-colors pt-0" />
</div>
                </div>
                <div >
                    <h6 className="text-xl"><b>100% ORIGINAL </b>guarantee for all products at myntra.com</h6>
                   <h6 className="pt-4"><b>Return within 14days</b> of receiving your order</h6>
                </div>
            </div>
        </div>
    );
}