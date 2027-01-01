import VIDEOS from "./../videos.json";

const SearchBar = ({ videos, onSearchVideo }) => {
  console.log(videos, onSearchVideo);
  return (
    <form>
      <label htmlFor="Search">
        Search:
        <input
          type="text"
          name="search"
          onInput={(e) => {
            searchVideoByName(
              e.currentTarget.value.toLowerCase(),
              videos,
              onSearchVideo,
            );
          }}
        />
      </label>
    </form>
  );
};

const searchVideoByName = (name, videos, onSearchVideo) => {
  let foundVideo = [];
  videos.forEach((video) => {
    name = name.toLowerCase();
    video.title = video.title.toLowerCase();
    if (video.title.includes(name)) {
      foundVideo.push(video);
    }
  });
  onSearchVideo(foundVideo);
};

export default SearchBar;
