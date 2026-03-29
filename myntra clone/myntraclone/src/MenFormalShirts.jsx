import Filter from "./Filter";

export default function MenFormalShirts() {
  const tshirt = [
    { position: 1, image: "mt1.png", name: "Men's Oversized Graphic Print Cotton T-shirt" },
    { position: 2, image: "mt2.png", name: "TRAQUILA Men Polo Collar T-shirt" },
    { position: 3, image: "mt3.png", name: "Kasendra Graphic Printed Round Neck T-Shirt" },
    { position: 4, image: "mt4.png", name: "glitchez Typo Print Oversized Fit T-shirt" },
    { position: 5, image: "mt5.png", name: "SZN Men Polo Collar Pockets T-shirt" },
    { position: 6, image: "mt6.png", name: "TRAQUILA HIP-HOP Ribbed Polo Collar Relaxed Fit T-shirt" },
    { position: 7, image: "mt7.png", name: "BENNY BROOKS Graphic Printed Drop-Shoulder Sleeves Cotton Oversized T-shirt" },
    { position: 8, image:"mt8.png", name: "HERE&NOW Printed Drop-Shoulder Sleeves Relaxed Pure Cotton T-shirt" },
    { position: 9, image: "mt9.png", name: "TRAQUILA HIP-HOP Polo Collar Relaxed Fit T-shirt" },
    { position: 10, image: "mt10.png", name: "MaverIQ Graphic Printed Drop-Shoulder Sleeves Oversized Cotton T-shirt" },
    { position: 11, image: "mt11.png", name: "SZN Men Polo Collar Pockets T-shirt" },
    { position: 12, image: "mt12.png", name: "glitchez Typo Print Oversized Fit T-shirt" }
  ];

  return (
    <div className="flex pt-20 bg-gray-50 min-h-screen">

      {/* Sidebar Filter - keep intact */}
      <div className="w-64">
        <Filter />
      </div>

      {/* Product Grid */}
      <div className="flex-1 px-6 py-10">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Men's Formal Shirts</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {tshirt.map((item) => (
            <div 
              key={item.position} 
              className="bg-white  shadow-md hover:shadow-lg transition p-3 flex flex-col items-center"
            >
              <img 
                src={item.image} 
                alt={item.name} 
                className=" w-48 h-48 object-cover"
              />
              <p className="mt-3 text-sm font-medium text-gray-700 text-center line-clamp-2">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
