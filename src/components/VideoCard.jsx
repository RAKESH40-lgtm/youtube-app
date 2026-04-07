import React from 'react'

const VideoCard = ({ video }) => {
  console.log(video)
  const { snippet, statistics } = video
  const { thumbnails, title, channelTitle } = snippet
  console.log(title)
  return (
   <div className="w-80 h-72 m-2 flex flex-col cursor-pointer">
  
  {/* Thumbnail */}
  <div className="w-full h-44 flex-shrink-0">
    <img
      src={thumbnails.high.url}
      alt={`Thumbnail for ${title}`}
      className="w-full h-full object-cover rounded-lg"
    />
  </div>

  {/* Content */}
  <div className="flex gap-3 mt-3 flex-1 overflow-hidden">
    
    {/* Avatar */}
    <img
      src={thumbnails.default.url}
      alt={`${channelTitle} avatar`}
      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
    />

    {/* Text */}
    <div className="flex flex-col overflow-hidden">
      
      {/* Title */}
      <h3 className="text-sm font-semibold line-clamp-2 leading-tight text-gray-900" title={title}>
        {title}
      </h3>

      {/* Channel */}
      <p className="text-xs text-gray-600 truncate mt-1">
        {channelTitle}
      </p>

      {/* Views */}
      <p className="text-xs text-gray-600">
        {statistics.viewCount} views
      </p>

    </div>
  </div>

</div>
  )
}

export default VideoCard
