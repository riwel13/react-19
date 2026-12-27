import { useContext } from "react";
import { ImageContext } from "../../context/ImageContext";

import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem"
import Button from "../Button/Button"

import style from "./ImageG.module.css";

function ImageG () {
  

    const {images,isLoading,error,loadMore}=useContext(ImageContext)

    if (error) {
      return <p>{error}</p>
    }
    return(
      <>
      
      <ul className={style.list}>
        {images.map((img) => {
            return(
                <ImageGalleryItem key={img.id} image={img} />
            )
        })}
      </ul>
      {images.length > 0 && !isLoading && <Button onClick={loadMore}/> }
      </>
    )
  
}
export default ImageG