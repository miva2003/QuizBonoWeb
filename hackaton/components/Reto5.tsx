export default function Reto5() {
  return (
    <div className="w-full min-h-[300px] flex flex-col items-center justify-center py-10">
      <h2 className="text-xl font-bold text-center mb-6">
        Reto 5 - Navbar
      </h2>

      <div className="flex flex-col gap-6">
        {/* Navbar normal */}
        <div className="flex justify-center">
          <div className="bg-gray-800 text-white p-4 flex justify-between items-center rounded w-[800px]">
            <div className="font-bold text-lg">Navbar</div>

            <div className="flex gap-6">
              <a href="#">Home</a>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">About</a>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search"
                className="bg-white px-3 py-1 rounded text-black"
              />
              <button className="bg-blue-600 px-3 py-1 rounded">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Navbar invertida */}
        <div className="flex justify-center">
          <div className="bg-gray-800 text-white p-4 flex justify-between items-center rounded w-[800px]">
            <div className="flex gap-2">
              <button className="bg-blue-600 px-3 py-1 rounded">
                Search
              </button>
              <input
                type="text"
                placeholder="Search"
                className="bg-white px-3 py-1 rounded text-black"
              />
            </div>

            <div className="flex gap-6">
              <a href="#">About</a>
              <a href="#">Pricing</a>
              <a href="#">Features</a>
              <a href="#">Home</a>
            </div>

            <div className="font-bold text-lg">Navbar</div>
          </div>
        </div>
      </div>
    </div>
  );
}