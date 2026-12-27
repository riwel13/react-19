import { createContext, useState, useCallback, useMemo, use } from "react";
// import { API_KEY, fetchImages } from "./servis/api";
export const API_KEY = "38856318-f5f33f554c3f8142940e8ba83"

export const ImageContext = createContext();

export function ImageProvider({ children }) {
    const [images, setImages] = useState([]);
    const [searchValue, setSearchValue] = useState("");
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [largeImage, setLargeImage] = useState(null);


    const searchImages = useCallback(async (searchValue) => {
        setIsLoading(true);
        setPage(1);
        setSearchValue(searchValue);
        setImages([]);
        setError(null);

        try {
            const params = new URLSearchParams({
                key: API_KEY,
                q: searchValue,
                page: 1,
                image_type: "photo",
                orientation: "horizontal",
                per_page: 12,
            });

            function fetchImages() {
                const url = `https://pixabay.com/api/?${params}`;
                return fetch(url)
                    .then((res) => res.json())
                    .then((res) => res.hits);
            };

            setImages(await fetchImages())

        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const loadMore = useCallback(async () => {
        const nextPage = page + 1
        setIsLoading(true);
        setError(null)

        try {
            const params = new URLSearchParams({
                key: API_KEY,
                q: searchValue,
                page: nextPage,
                image_type: "photo",
                orientation: "horizontal",
                per_page: 12,
            });

            function fetchImages() {
                const url = `https://pixabay.com/api/?${params}`;
                return fetch(url)
                    .then((res) => res.json())
                    .then((res) => res.hits);
            };

            const data = await fetchImages()

            setImages((prev) => [...prev, ...data])
            setPage(nextPage);

        }
        catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }






    }, [page, searchValue])


    const contextValue = useMemo(() => {
    return {
      images,
      setImages,
      searchValue,
      setSearchValue,
      page,
      setPage,
      isLoading,
      setIsLoading,
      error,
      setError,
      largeImage,
      setLargeImage,
      searchImages,
      loadMore,
    };
  }, [images, searchValue, page, isLoading, error, largeImage]);



    return <ImageContext.Provider value={contextValue}>{children}</ImageContext.Provider>;
}
