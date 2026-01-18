import { useDispatch } from "react-redux"
import { showsideBar } from "../utils/Slices/app-slice"

const Head = () => {
  const dispatch=useDispatch()
  const toggleSidebar=()=>{
    dispatch(showsideBar())
  }
  return (
    <div className='w-full  flex  gap-1 shadow-2xl items-center'>
      <div className="w-1/2  flex py-[1%] ">
        <img src='https://tse1.mm.bing.net/th/id/OIP.b39LAXKNkpHiwER4zpFangHaHa' alt="menu-con" className="w-1/4 h-10" onClick={toggleSidebar}/>
        <img src="https://tse2.mm.bing.net/th/id/OIP.GI-BG3ush4Rk80vmiAqMjgHaBr" alt="logo-icon" className="w-1/2 h-9 "/>
      </div>
      <div className="w-1/2 flex">
        <input type="text" name="search" className="w-10/12 p-2 rounded-l-full border-1" placeholder="Search"/>
        <button className="p-2 border border-gray-200 rounded-r-full bg-gray-300 text-white">🔍</button>
      </div>
      
    </div>
  )
}

export default Head
