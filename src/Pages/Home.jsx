import Allvideos from "../Components/Allvideos";
import SearchBar from "../Components/SearchBar";
import VIDEOS from "./../videos.json";
import { useState } from "react";

const Home = () => {
  const [videos, setVideos] = useState(VIDEOS);
  const [filtredVideos, setFiltredVideos] = useState(VIDEOS);
  const handleSearchVideo = (results) => {
    setFiltredVideos(results);
  };
  console.log(filtredVideos);

  return (
    <>
      <SearchBar videos={videos} onSearchVideo={handleSearchVideo} />
      <Allvideos videos={filtredVideos} />;
    </>
  );
};

export default Home;
