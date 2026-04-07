import React from 'react'
import { useSearchParams } from 'react-router-dom';

const VideoContainer = () => {
const [searchParams] = useSearchParams();
  return (
    <div className="flex flex-col w-full">
         <div className="px-5 flex w-full">
           <div className="">
             <iframe
               width="800"
               height="500"
               src={"https://www.youtube.com/embed/" + searchParams.get("v")}
               title="YouTube video player"
               frameBorder="0"
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
               allowFullScreen
             ></iframe>
           </div>
           {/* <div className="w-full">
             <LiveChat />
           </div> */}
         </div>
         {/* <CommentsContainer /> */}
       </div>
  )
}

export default VideoContainer
