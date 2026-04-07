import { useDispatch } from "react-redux"
import { showsideBar } from "../utils/Slices/app-slice"

const Head = () => {
  const dispatch = useDispatch()
  const toggleSidebar = () => {
    dispatch(showsideBar())
  }
  return (
    <div className="w-full flex flex-col sm:flex-row items-center gap-2 sm:gap-1 shadow-2xl p-2">

      {/* Left section */}
      <div className="w-full sm:w-1/2 flex items-center justify-between sm:justify-start gap-2">
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.b39LAXKNkpHiwER4zpFangHaHa"
          alt="menu-con"
          className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer"
          onClick={toggleSidebar}
        />
        <img
          src="https://tse2.mm.bing.net/th/id/OIP.GI-BG3ush4Rk80vmiAqMjgHaBr"
          alt="logo-icon"
          className="w-28 sm:w-36 h-8 object-contain"
        />
      </div>

      {/* Right section (search) */}
      <div className="w-full sm:w-1/2 flex items-center">
        <input
          type="text"
          name="search"
          placeholder="Search"
          className="w-full sm:w-10/12 p-2 rounded-l-full border border-gray-300 outline-none"
        />
        <button className="p-2 px-4 border border-gray-300 rounded-r-full bg-gray-300 text-white">
          🔍
        </button>
      </div>

    </div>
  )
}

export default Head
