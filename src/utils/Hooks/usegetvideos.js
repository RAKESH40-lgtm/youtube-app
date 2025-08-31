import { VIDEO_URL } from "../constant"

export const usegetvideos=async ()=>{
    
    const getvideos= await fetch(VIDEO_URL)
    const jsonData=await getvideos.json()
    return jsonData
}