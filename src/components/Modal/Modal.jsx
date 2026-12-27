import { useEffect } from "react";
import style from "./Modal.module.css";

function Modal({largeImage, onClose}) {

  useEffect(() => {

    const handleEscapeModalClose = (e) => {
      if (e.code === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscapeModalClose)
    return () => {
      window.removeEventListener("keydown", handleEscapeModalClose)
    }




  },[onClose])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

    return (
      <div className={style.beackdrop} onClick={handleBackdropClick}>
        <div className={style.modal}>
          <img src={largeImage} className={style.img} alt="" />
        </div>
      </div>
    );
  
}
export default Modal;
