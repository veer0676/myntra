import PriceSlider from "./PriceSlider";

export default function Filter() {
  return (
    <div className=" flex flex-col bg-gray-100 pt-4 px-4 space-y-5 pb-4">
      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Filters</h3>
      <div>
        <h5 className="font-medium text-gray-700 mb-2 border-b pb-1">Brand</h5>
        <div className="flex flex-col space-y-2 text-sm text-gray-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" /> RedTape
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> H&M
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Roadster
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Glitchez
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Snitch
          </label>
        </div>
      </div>
      <div>
        <h5 className="font-medium text-gray-700 mb-2 border-b pb-1">Price</h5>
        <div className="pl-1">
          <PriceSlider />
        </div>
      </div>
      <div>
        <h5 className="font-medium text-gray-700 mb-2 border-b pb-1">Color</h5>
        <div className="flex flex-col space-y-2 text-sm text-gray-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Red
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Blue
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Black
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Brown
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Gray
          </label>
        </div>
      </div>
    </div>
  );
}
