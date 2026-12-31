const SearchBar = () => {
  return (
    <form>
      <label htmlFor="">
        <input
          type="text"
          name="search"
          onInput={(e) => {
            searchVideo(e);
          }}
        />
      </label>
    </form>
  );
};

const searchVideo = (e) => {
  console.log("test");
};

export default SearchBar;
