import CustomHeader from "./shared/components/CustomHeader"

import { SearchBar } from "./shared/components/SearchBar"
import { PreviousSearches } from "./Gifs/components/PreviousSearches"
import { GifList } from "./Gifs/components/GifList"

import { useGifs } from "./Gifs/hooks/useGifs"

export const GifsApp = () => {

    const { previousSearches, data, handleTermClicked, handleSearch } = useGifs()

    return (
        <>
            {/* Header */}
            <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el gif perfecto" />

            {/* Search */}
            <SearchBar placeholder="Buscar gif" nameButton="Buscar" onQuery={handleSearch} />

            {/* Previous searches */}
            <PreviousSearches searches={previousSearches} onLabelClicked={handleTermClicked} />

            {/* Gifs */}
            <GifList gifs={data} />
        </>
    )
}
