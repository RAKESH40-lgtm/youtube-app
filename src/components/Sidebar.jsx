import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

const Sidebar = () => {
  const isOpened=useSelector(store=>store.appStore.isMenuShow)
  if(!isOpened) return null
  return (
    <div className='p-4 w-43  shadow-2xl'>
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
