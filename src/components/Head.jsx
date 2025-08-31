import { useDispatch } from "react-redux"
import { showsideBar } from "../utils/Slices/app-slice"

const Head = () => {
  const dispatch=useDispatch()
  const toggleSidebar=()=>{
    dispatch(showsideBar())
  }
  return (
    <div className='grid grid-cols-12 py-3  px-2 m-2 shadow-xl'>
      <div className="flex col-span-1 justify-between py-2">
        <img src='https://tse1.mm.bing.net/th/id/OIP.b39LAXKNkpHiwER4zpFangHaHa' alt="menu-con" className="h-9 cursor-pointer" onClick={toggleSidebar}/>
        <img src="https://tse2.mm.bing.net/th/id/OIP.GI-BG3ush4Rk80vmiAqMjgHaBr" alt="logo-icon" className="h-9 pl-2"/>
      </div>
      <div className="col-span-10  px-57 py-2 flex">
        <input type="text" name="search" className="w-100 p-2 border border-gray-200 rounded-l-full" placeholder="Search"/>
        <button className="p-2 border border-gray-200 rounded-r-full bg-gray-300 text-white">Search</button>
      </div>

      <div className="col-span-1">
        <img src="https://static.vecteezy.com/system/resources/previews/018/765/757/original/user-profile-icon-in-flat-style-member-avatar-illustration-on-isolated-background-human-permission-sign-business-concept-vector.jpg" alt="user"  className="h-14"/>
      </div>
    </div>
  )
}

export default Head
