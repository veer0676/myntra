import React from "react";
export default function Products()
{
    const p1=[
        {
            id:1,
            price:"499",
            name:"comfy casual shoes",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/MSX3QTMF_73993eeee48c472fa4f5c69b3696a0ca.png"
        },
        {
            id:2,
            price:"199",
            name:"deodrants",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/8nY49yv6_2ac65b37e50645728658d8d7a75a5fd1.png"
        },
        {
            id:3,
            price:"399",
            name:"breezy flip flops",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/12VHHmXG_5dc5e78601174f9087339eaa7723cc43.png"
        },
        {
            id:4,
            price:"799",
            name:"sharp formal shoes",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/G8tg5Sl2_70a3ffda53da4adbbfbe6cad2b0a418b.png"
        },
        {
            id:5,
            price:"699",
            name:"trendy jeans",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/MSX3QTMF_73993eeee48c472fa4f5c69b3696a0ca.png"
        },
        {
            id:6,
            price:"499",
            name:"perfumes",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/OJvOUlQW_415a6f82c0ff4c38a3b650c734d3b52e.png"
        },
        {
            id:7,
            price:"1299",
            name:"backpacks",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/RYMYFMOO_ab6eb526601841019b9acd933df1bed6.png"
        },
        {
            id:8,
            price:"299",
            name:"bedsheets",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/aRBN2tk4_964c12c29366441ab74f35f4efdf9591.png"
        },
        {
            id:9,
            price:"149",
            name:"body lotions",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/b1M22Uns_fddc69ba45484eeda68f58756b71037e.png"
        },
        {
            id:10,
            price:"479",
            name:"conditioners",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/oCWlb7u4_17a5608b5a6d410da830b519b57da3b6.png"
        },
        {
            id:11,
            price:"199",
            name:"day creams",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/of67fd3n_dcd2889a4a414ff9ab60ab881934b6ad.png"
        },
        {
            id:12,
            price:"349",
            name:"sunscreens",
            pic:"https://m.media-amazon.com/images/I/41W4JRKxo8L._SX300_SY300_QL70_FMwebp_.jpg"
        },
        {
            id:13,
            price:"249",
            name:"bb & cc creams",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/qOsCixJM_9e023a3fbfcc48f78367ba593e64b8cb.png"
        },
        {
            id:14,
            price:"499",
            name:"women tops",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/r8nIwSKg_d9437733c64b42a49122dbcd98885706.png"
        },
        {
            id:15,
            price:"399",
            name:"easy casual shoes",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/rTLGu6Uh_a7a63c3327d343a79a56f3a58eee52e3.png"
        },
        {
            id:16,
            price:"799",
            name:"chic co-ords",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/tRX72V2a_47fba08feddc4ad8b9ad5c8dc04c45b3.png"
        },
        {
            id:17,
            price:"1399",
            name:"elegant dresses",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/vEWFYOye_14f4f7547ecb4c079855f8301128df46.png"
        },
        {
            id:18,
            price:"299",
            name:"strinking flats",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/10/wFPkZ6H1_c9bb52d0824d4edcb2dbec7fe2f800d0.png"
        }
        
    ];
    
    const p2=[
        {
            id:19,
            price:"499",
            name:"active sports shoes",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/retaillabs/2023/8/3/a06120fd-caa3-4dac-93c3-3d4d574f8d7c1691087170219-image_png_116457033.png"
        },
        {
            id:20,
            price:"599",
            name:"stylish tops",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/retaillabs/2023/8/4/71a69cc9-210a-4a95-b37f-78319c8f33761691141606256-image_png2064277310.png"
        },
        {
            id:21,
            price:"599",
            name:"smart trousers",
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/retaillabs/2023/8/4/921e38ac-f903-4701-a419-df42b9448ef51691142513445-image_png1803300271.png"
        },
        {
            id:22,
            price:"249",
            name:"laid back-tshirts",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/3b8762c2-8c67-46ff-8a4e-f8d0bf6c38121743665152429-image_png282063139.png"
        },
        {
            id:23,
            price:"249",
            name:"daily watches",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/6d3a4cec-35ee-4002-b8c9-115b7979eb4e1743665003385-image_png225290513.png"
        },
        {
            id:24,
            price:"899",
            name:"ethnic dresses",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/08fed317-13c3-4fca-925f-4e3f904adf6e1743664846782-image_png_345798654.png"
        },
        {
            id:25,
            price:"349",
            name:"face cleansers",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/9ca117d1-1c90-4217-8615-f5d9a66245251743664924386-image_png676529993.png"
        },
        {
            id:26,
            price:"899",
            name:"hair care",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/62d92229-2d9d-4cc6-933f-1facd190248c1743664969307-image_png_1434304747.png"
        },
        {
            id:27,
            price:"299",
            name:"hair oils",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/925ace95-64e1-4692-92c0-826bde3f838b1743664826626-image_png2008444094.png"
        },
        {
            id:28,
            price:"799",
            name:"head phones",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/62628ecd-af1d-4b81-8a82-302520ade5061743664952778-image_png_1238714099.png"
        },
        {
            id:29,
            price:"199",
            name:"lip balms",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/a478f3f4-b261-4d42-8b41-ba8e38eed7491743665021245-3d887b9c-1741-4f13-928f-4e052f5b4858.png"
        },
        {
            id:30,
            price:"349",
            name:"serums and gels",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/b3b8e1d5-0b7f-4ac2-988a-e1a2a4b71ef51743664985845-image_png747386139.png"
        },
        {
            id:31,
            price:"599",
            name:"agile sports shoes",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/b17e2c3a-6827-4232-b2c7-1c7a3ed0b9ba1743665081294-image_png2131570976.png"
        },
        {
            id:32,
            price:"699",
            name:"relaxed trackpants",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/bb80e70c-df47-45e1-a5fa-770846769a7d1743665099089-image_png_852971279.png"
        },
        {
            id:33,
            price:"799",
            name:"tailored trousers",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/bc244f6b-ec59-4e0a-affb-84a062bdb5e11743665134126-image_png69923319.png"
        },
        {
            id:34,
            price:"499",
            name:"sturdy trolleys",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/e227f4c1-b6c6-4abc-bfcf-4693266d102a1743665039878-image_png_1046077641.png"
        },
        {
            id:35,
            price:"399",
            name:"casual tshirts",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/edb347da-f35b-4d68-91d7-e3b0abba39f01743664908755-cf0de057-98b8-4d14-968d-8b35878100db.png"
        },
        {
            id:36,
            price:"1499",
            name:"top timepieces",
            pic:"https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/f1c6e58a-b514-4081-9c10-096dde097ac91743665116601-image_png_1886899461.png"
        }
        
    ];
    const wowdeal=[
        {
            id:37,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/29/00e27983-d373-4d86-9f25-3e46a18ec12a1690609817622-Top_casual_Styles-_Levi-s-_Tommy_Min_40.png",
            brand:"Snitch",
        },
        {
            id:38,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/0c399e2c-9797-483d-bf6c-0852d5d21db21690773010989-BHPC.png",
            brand:"Roadsters",
        },
        {
            id:39,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/6b6c7162-0086-4967-90c8-ec4792ec200c1690773011082-Dorothy_Perkin-_Boohoo.png",
            brand:"Bewakoof",
        },
        {
            id:40,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/7aac1f32-1a1a-4ba6-924b-ee1c28553aed1690773011304-Nautica.png",
            brand:"H&M",
        },
        {
            id:41,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/81bcb28d-55f3-4d7b-bb5a-7cf7ee7fd8031690773011370-The_Collective.png",
            brand:"Souled Store",
        },
        {
            id:42,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/92d5e2ec-a736-4bfd-832b-6972121829c91690773010945-Aldo.png",
            brand:"Bewakoof",
        },
        {
            id:43,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/331d0d67-95de-4e58-b774-add891464af01690773011037-Calvin_Klein.png",
            brand:"Glitches",
        },
        {
            id:44,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/044555a5-9987-4a06-8679-8aeb2dd963f91690773011013-boohooMan.png",
            brand:"Mankori",
        },
        {
            id:45,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/437645a4-988c-4f53-aff3-b1fdb34938481690773011106-FCUK.png",
            brand:"Portonics",
        },
        {
            id:46,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/d400d2ce-5755-4c86-96b8-26899aea6ea61690773011130-GANT.png",
            brand:"Myntra",
        },
        {
            id:47,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/31/d521c019-8fcd-4f36-a56f-7a1b9095e2661690773010958-Antony_Morato.png",
            brand:"Snitch",
        },
        {
            id:48,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/6366f7f4-3942-4cbc-af0d-3b63c0f9add71691142685532-image_png45885503.png",
            brand:"abc",
        },
        {
            id:49,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/2/805eeb23-ec17-4b50-b798-1244133c02041690955797245-image_png_1993656242.png",
            brand:"Apple",
        },
        {
            id:50,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/2/9699db4e-8162-406a-85ba-e92116f0019f1690955825591-image_png2047004151.png",
            brand:"Mamaearth",
        },
        {
            id:51,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/3/2ccbd34a-3340-4b55-bd4e-2ac182e425c11691079149976-image_png_1139490265.png",
            brand:"Glitches",
        },
        {
            id:52,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/6ddcd2e5-20c6-4672-9b02-7d2117550f641691142512854-image_png242033865.png",
            brand:"Bellavita"
        },
        {
            id:53,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/7/29/00e27983-d373-4d86-9f25-3e46a18ec12a1690609817622-Top_casual_Styles-_Levi-s-_Tommy_Min_40.png",
           brand:"abc"
        },
        {
            id:54,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/7abcde7c-18e5-44c5-9cd9-c1490daa842a1691142533559-image_png2078004791.png",
            brand:"Dr. Sheths",
        },
        {
            id:55,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/26abfeae-7980-4263-aac2-2e6206035da81691142704308-image_png_391142713.png",
            brand:"bfg",
        },
        {
            id:56,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/6366f7f4-3942-4cbc-af0d-3b63c0f9add71691142685532-image_png45885503.png",
            brand:"adidas",
        },
        {
            id:57,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/944486f4-8cf8-456e-a0d5-c2655bf1deaa1691131597834-image_png_1935947130.png",
            brand:"MamaEarth",
        },
        {
            id:58,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/b504644b-f446-48c9-b928-36f1958bd19a1691142484406-image_png_292913761.png",
            brand:"Bewakoof"
        },
        {
            id:59,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/ca44e488-c06b-48ce-814f-3a1e3e66e08b1691142548139-image_png_840304476.png",
            brand:"Portonics"
        },
        {
            id:60,
            pic:"https://assets.myntassets.com/f_webp,w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/ccebd3fc-3628-4eb5-9604-5487049c2cff1691142886405-image_png356438875.png",
            brand:"efg"
        },
    ];
    const sbc=[
        {
            id:61,
            pic:"v1.png",
            description:"Women Athenic Wear"
        },
        {
            id:62,
            pic:"v2.png", description:"Men T-shirts"
        },
        {
            id:63,
            pic:"v19.png", description:"Cross-Bags"
        },
        {
            id:64,
            pic:"v13.png", description:"Sunglasses"
        },
        {
            id:65,
            pic:"v5.png",description:"Gym Vest"
        },
        {
            id:66,
            pic:"v20.png",description:"Perfumes"
        },
        {
            id:67,
            pic:"v30.png",description:"Track Pants"
        },
        {
            id:68,
            pic:"v7.png",description:"Lip Sticks"
        },
        {
            id:69,
            pic:"v8.png",description:"Tops"
        },
        {
            id:70,
            pic:"v9.png",description:"Hair bands"
        },
        {
            id:71,
            pic:"v10.png",description:"Hand Bags"
        },
        {
            id:72,
            pic:"v21.png",description:"Trousers"
        },
        {
            id:73,
            pic:"v11.png", description:"Coushion Covers"
        },
        {
            id:74,
            pic:"v12.png", description:"Key Rings"
        },
        {
            id:75,
            pic:"v13.png", description:"Hair Pin"
        },
        {
            id:76,
            pic:"v14.png", description:"Analog watches"
        },
        {
            id:77,
            pic:"v15.png",description:"Glasses"
        },
        {
            id:78,
            pic:"v16.png",description:"Gloves"
        },
        {
            id:79,
            pic:"v17.png",description:"Fency Men chains"
        },
        {
            id:80,
            pic:"v18.png", description:"Trendy Wallets"
        },
        {
            id:81,
            pic:"v19.png",description:"Hair Extensions"
        },
        {
            id:82,
            pic:"v20.png",description:"Cap"
        },
        {
            id:83,
            pic:"v21.png", description:"Stylish Belts"
        },
        {
            id:85,
            pic:"v22.png",description:"Glasses"
        },
        {
            id:86,
            pic:"v23.png", description:"Glasses"
        },
        {
            id:87,
            pic:"v24.png",description:"Glasses"
        },
        {
            id:88,
            pic:"v25.png",description:"Glasses"
        },
        {
            id:89,
            pic:"v26.png", description:"Glasses"
        },
        {
            id:90,
            pic:"v27.png",description:"Glasses"
        },
        {
            id:91,
            pic:"v28.png",description:"Glasses"
        },
        
    ];
    return(
        <div className="bg-white pb-10">
            
            <div className="pt-4 flex flex-col ">
  <h2 className="text-green-800 text-6xl font-bold float-left py-10 pl-15">RISING STAR</h2>
</div>
<div className="mt-2 mb-2">
<div className="flex overflow-x-auto space-x-0 gap-0 scrollbar-hide mr-0 ml-0 ">
  {p2.map((item) => (
    <div key={item.id} className="flex flex-col items-center  gap-0">
      <div className=" ">
        <img src={item.pic} className="bg-white   w-64 h-64 overflow-hidden object-cover" />
      </div>
      <div className="w-48 text-center ">
      </div>
    </div>
  ))}
</div>
<div className="pt-4 flex flex-col">
                <h2 className="text-green-800 text-6xl font-bold float-left py-10 pl-15">
                    LUXE GRAND REDUCTION DEALS
                </h2>
            </div>
</div>
<div className="mt-10 mb-2">
<div className="flex overflow-x-auto space-x-0 gap-0 scrollbar-hide mr-0 ml-0 ">
  {p1.map((item) => (
    <div key={item.id} className="flex flex-col items-center  gap-0">
      <div className=" ">
        <img src={item.pic} className="bg-white   w-64 h-64 overflow-hidden object-cover " />
      </div>
      <div className="w-48 text-center ">
      
      </div>
    </div>
  ))}
  
</div>

</div>
<div className="pt-4 flex flex-col">
                <h2 className="text-green-800 text-6xl font-bold float-left py-10 pl-15">
                Medal Worthy Brands To Bag
                </h2>
            </div>
<div className="mt-10 mb-2">
<div className="flex overflow-x-auto space-x-0 gap-0 scrollbar-hide mr-0 ml-0 ">
  {wowdeal.map((item) => (
    <div key={item.id} className="flex flex-col items-center  gap-4">
      <div className=" ">
        <img src={item.pic} className=" w-64 h-64 overflow-hidden object-cover transition-transform duration-500 hover:scale-105" />
      </div>
      <div className="w-48 text-center ">
      </div>
    </div>
  ))}
</div>
</div>
<div className="pt-4 flex flex-col">
                <h2 className="text-green-800 text-6xl font-bold float-left py-10 pl-15">
                Medal Worthy Brands To Bag
                </h2>
            </div>

<div className="grid grid-cols-6 gap-2 pt-4  ml-6 mr-6 ">
  {sbc.map((item) => (
    <div
      key={item.id}
      className="h-[300px] w-[200px]  bg-cover bg-center flex items-end transition-transform duration-500 hover:scale-105 z-10"
    >
<img src={item.pic}/>
    </div>
  ))}
</div>
        </div>
    );
}