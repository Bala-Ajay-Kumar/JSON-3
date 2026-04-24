import React,{useState,useEffect} from 'react'
const Photos ="https://jsonplaceholder.typicode.com/photos"
console.log(Photos)
const Third = () => {

    const [photos,setphotos]=useState([])
    const UsePhotos =async()=>{
        const response = await fetch(Photos)
        const newPhotodata =await response.json()
        setphotos(newPhotodata)
    }

useEffect(()=>{
  console.log(UsePhotos())
},[])

console.log(photos)

  return (
    <div> 
      {photos.map((photositem)=>{
        return(
            <div className="photositem-container">
                <h2>{photositem.albumId}</h2>
                <h3>{photositem.id}</h3>
                <p>{photositem.title}</p>
                <p>{photositem.url}</p> 
                <button>{photositem.thumbnailUrl}</button>
            </div>
        )
      })}
    </div>
  )
}

export default Third
