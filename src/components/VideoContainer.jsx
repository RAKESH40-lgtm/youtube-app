import React from 'react'
import { useSearchParams } from 'react-router-dom';

const VideoContainer = () => {
const [searchParams] = useSearchParams();
  return (
    <div>
      <iframe width="800" height="400" src={"https://www.youtube.com/embed/"+searchParams.get("v")} title="YouTube video player" frameborder="0" allow="accelerometer; autoPlay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  )
}

export default VideoContainer
