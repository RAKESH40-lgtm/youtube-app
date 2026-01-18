import React from 'react'

const VideoCard = ({video}) => {
    console.log(video)
    const {snippet,statistics}=video
    const {thumbnails,title,channelTitle}=snippet
    console.log(title)
  return (
    <div className='max-w-sm m-2 p-2  shadow-md hover:bg-gray-100'>
      <img className = "object-cover" src={thumbnails.high.url} alt='youtube-image' width={thumbnails.high.width} height={thumbnails.high.height}/>
      <div className='p-2'>
        <h6 className='text-2xl font-bold'>{title}</h6>
        <p>{channelTitle}</p>
        <p>{statistics.viewCount} views</p>
      </div>
    </div>
  )
}

export default VideoCard
