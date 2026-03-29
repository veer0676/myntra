import React from 'react';
export default function Banner1() {
  const brands=[
    {
        id:92,
        brand:"",
        image:"https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2025/SEPTEMBER/9/Q2ka84YG_e5ef4214a34b4163930fe64583c42738.jpg"
    },
    {
        id:93,
        brand:"",
        image:"https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2025/SEPTEMBER/9/siIKspe6_70d8fd6e6203478b8e5f777303fec782.jpg"
    },
    {
        id:94,
        brand:"",
        image:"https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2025/SEPTEMBER/9/ay9MZNPN_ae8bcbff805b4782af5a13b5f3a61018.jpg"
    }
];
const gif=[
    {
        id:99,
        image:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/SEPTEMBER/9/uAYJTX8W_d2689c87040e405792494b52e198aaa2.gif"
    },
];
const gif2=[
    {
        id:100,
        image:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/SEPTEMBER/10/qzwKgc4S_9eb2c99524a94325b8730020765f7587.gif"
    }
];
const undergif2=[
    {
        id:101,
        image:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/SEPTEMBER/11/kBZLbOhF_15ce9b7128b64bbc8a5fc7084fac643b.jpg",
    }
];
  return (
    <div className='bg-white'>
   <div className='grid grid-cols-2 h-auto pt-20'>
    <img src='banner1.png'className='h-full'/>
    <img src='banner2.png'
    className='h-full'/>
   </div>
   <div className="flex overflow-x-auto gap-4">
  {brands.map((item) => (
    <img key={item.id} src={item.image} className="h-full w-full object-contain" />
  ))}
</div>
<div className="">
  {gif.map((item) => (
    <img key={item.id} src={item.image} className="h-full w-full object-contain" />
  ))}
  </div>
  <div className="">
  {gif2.map((item) => (
    <img key={item.id} src={item.image} className="h-full w-full object-contain" />
  ))}
</div>
<div className="">
  {undergif2.map((item) => (
    <img key={item.id} src={item.image} className="h-full w-full object-contain" />
  ))}
</div>
  </div>
  );
}
