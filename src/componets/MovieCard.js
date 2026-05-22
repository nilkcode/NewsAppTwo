import React from 'react'
import default_Image from "../assets/Default_Img.png"

const MovieCard = ({ title, description, rating ,imageURL}) => {
      const imagePath =  imageURL
     
    //  console.log(imagePath)
   
  return (
    <>
      <div className="movieCard">
          <img src={imagePath} height={200}  />
          <div className="movieInfo">
            <h3>{title}</h3>
            <p>{description}</p>
            <p>{rating}</p>
          </div>
        </div>
    </>
  )
}

export default MovieCard