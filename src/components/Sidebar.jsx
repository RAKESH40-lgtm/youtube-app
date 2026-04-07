import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

const Sidebar = () => {
  const isOpened=useSelector(store=>store.appStore.isMenuShow)
  if(!isOpened) return null
  return (
   <div className="hidden sm:flex sm:flex-col w-56 md:w-64 h-screen shadow-xl bg-white">
  
  {/* Main menu */}
  <ul className="px-4 py-2 space-y-2">
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      <Link to="/">Home</Link>
    </li>
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      Short
    </li>
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      Subscription
    </li>
  </ul>

  {/* Divider */}
  <h2 className="text-lg px-4 py-2 border-t border-gray-200 mt-2">
    You
  </h2>

  {/* User section */}
  <ul className="px-4 py-2 space-y-2">
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      History
    </li>
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      Playlist
    </li>
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      Watch later
    </li>
    <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
      Liked videos
    </li>
  </ul>

</div>
  )
}

export default Sidebar
