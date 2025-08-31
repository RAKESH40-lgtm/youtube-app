import React, { useEffect, useState } from 'react'
import VideoCard from './VideoCard'
import { VIDEO_URL } from '../utils/constant'
import ShimmerUI from './ShimmerUI'
import { Link } from 'react-router-dom'

const MainContainer = () => {
  const [videos, setVideos] = useState([])
  useEffect(() => {
    getVideos()
  }, [])
  const getVideos = async () => {
    const getvideos = await fetch(VIDEO_URL)
    const jsonData = await getvideos.json()
    console.log(jsonData.items)
    setVideos(jsonData.items)
  }
  if(videos.length ===0) return <ShimmerUI/>
  return (
    <div className='flex flex-wrap'>
      {videos.map((item)=><Link to={"/watch?v="+item.id}><VideoCard key={item.id} video={item} /></Link>)}
    </div>
  )
}

export default MainContainer
