import React from 'react'

const VideoCard = ({video}) => {
    console.log(video)
    const {snippet,statistics}=video
    const {thumbnails,title,channelTitle}=snippet
  return (
    <div className='p-2 w-60 m-2 shadow-md'>
      <img src={thumbnails.high.url} alt='youtube-image' width={thumbnails.high.width} height={thumbnails.high.height}/>
      <ul className='p-1'>
        <li className='font-bold'>{title}</li>
        <li>{channelTitle}</li>
        <li>{statistics.viewCount} views</li>
      </ul>
    </div>
  )
}

export default VideoCard
