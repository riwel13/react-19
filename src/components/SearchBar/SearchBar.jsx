import { useContext, useState } from "react";
import style from "./SearchBar.module.css"

import { ImageContext } from "../../context/ImageContext";

function SearchBar () {

  const [searchValue, setSearchValue] = useState("");

  const { searchImages } = useContext(ImageContext);

  const handleSubmit = (evt) => {
    evt.preventDefault()

    if (searchValue === "") {
      return
    }
    searchImages(searchValue)
  };

    return (
      <>
        <header className={style.searchbar}>
          <form className={style.form} onSubmit={handleSubmit}>
            <button className={style.button} type="submit">
              <span>Search</span>
            </button>

            <input className={style.input} type="text" value={searchValue}
            onChange={(evt) => setSearchValue(evt.target.value)}/>
          </form>
        </header>
      </>
    );
  }

export default SearchBar;
