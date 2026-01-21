import { useRef, useState } from "react"
import type { Gif } from "../interface/gif.interface"
import { getGifsByQuery } from "../actions/get-gifs-by-query.action"

//const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {

    const [previousSearches, setPreviousSearches] = useState<string[]>([])

    const [data, setData] = useState<Gif[]>([])

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleTermClicked = async (term: string) => {
        if (gifsCache.current[term]) {
            setData(gifsCache.current[term])
            return;
        }
        const gifs = await getGifsByQuery(term)
        setData(gifs)
    }

    const handleSearch = async (query: string = '') => {
        query = query.trim().toLowerCase();

        if (query.length === 0) return;

        if (previousSearches.includes(query)) return;

        setPreviousSearches([query, ...previousSearches].slice(0, 8))

        const responseData = await getGifsByQuery(query)

        setData(responseData)

        gifsCache.current[query] = responseData;

    }

    return {
        previousSearches,
        data,
        handleTermClicked,
        handleSearch
    }
}
