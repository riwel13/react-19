import style from "./ImageGalleryItem.module.css";
import { useContext } from "react";
import { ImageContext } from "../../context/ImageContext";
import confetti from "canvas-confetti";

function ImageGalleryItem({ image }) {
  const handleHover = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    confetti({
        particleCount: 25,
        spread: 130,
        startVelocity: 18,
        gravity: 0.8,
        ticks: rect.width,
        origin: {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
        },
        colors: ["#e27396", "#ecf2d8", "#eecfe3"],
        disableForReducedMotion: true
    });
};

  const { setLargeImage } = useContext(ImageContext);

  return (
    <li className={style.li} onMouseEnter={handleHover}>
      <img
        src={image.webformatURL}
        alt={image.tags}
        onClick={() => setLargeImage(image.largeImageURL)}
      />
    </li>
  );
}

export default ImageGalleryItem;
