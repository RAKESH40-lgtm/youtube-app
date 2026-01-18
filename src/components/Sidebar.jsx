import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

const Sidebar = () => {
  const isOpened=useSelector(store=>store.appStore.isMenuShow)
  if(!isOpened) return null
  return (
    <div className='w-1/8 h-vh flex flex-col shadow-xl'>
      <ul className='px-4 m-2'>
        <li><Link to="/">Home</Link></li>
        <li>Short</li>
        <li>Subscription</li>
      </ul>
      <h2 className='text-lg px-4 m-2 border-t border-gray-100'>You</h2>
      <ul className='px-4'>
        <li>History</li>
        <li>Playlist</li>
        <li>Watch later</li>
        <li>Liked videos</li>
      </ul>
    </div>
  )
}

export default Sidebar
