import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action"
import GifsList from "./gifs/components/GifsList"
import SearchHistory from "./gifs/components/SearchHistory"
import { useGif } from "./gifs/hooks/useGif"


import CustomHeader from "./share/components/CustomHeader"
import SearchInput from "./share/components/SearchInput"



export default function GifsApp() {

  const {searchHistory, handleSearch, handleClickSearch, gifs} = useGif({history:['chocobo']});

  return (
    <div className="content-center">

      <CustomHeader
        title="Gifs Search"
        subtitle="find the best gifs here" />

      <SearchInput
        holder="serach gif"
        label="Search"
        onQuery={handleSearch} />

      <SearchHistory
        searchHistory={searchHistory}
        onClick={handleClickSearch} />

      <GifsList
        results={gifs} />

    </div>
  )
}