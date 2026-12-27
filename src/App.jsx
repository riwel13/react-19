import "./App.css";
import { useContext } from "react";
import { ImageContext } from "./context/ImageContext";

import SearchBar from "./components/SearchBar/SearchBar";
import ImageG from "./components/ImageG/ImageG";

import Loader from "./components/Loader/Loader";

import Modal from "./components/Modal/Modal";

function App() {

  const handleCloseModal = () => {
    setLargeImage(null);
  };

  const { largeImage, setLargeImage, isLoading, images } = useContext(ImageContext);

  return (
    <>
      <SearchBar />

      {isLoading && <Loader />}

      <ImageG />

      {largeImage && (
        <Modal largeImage={largeImage} onClose={handleCloseModal} />
      )}
    </>
  );
}

export default App;
