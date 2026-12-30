const VIDEOS = [
  {
    id: 1,
    title: "How to learn react",
    url: "https://www.youtube.com/watch?v=SqcY0GlETPk",
    cover: "https://img.youtube.com/vi/SqcY0GlETPk/hqdefault.jpg",
  },
  {
    id: 2,
    title: "How to learn css",
    url: "https://www.youtube.com/watch?v=0W6qz0-aDaM",
    cover: "https://img.youtube.com/vi/0W6qz0-aDaM/hqdefault.jpg",
  },
];

function Allvideos() {
  return (
    <div>
      {VIDEOS.map((video) => (
        <a key={video.id} href={video.url} target="_blank">
          <img src={video.cover} alt={video.title} width={300} />
          <h3>{video.title}</h3>
        </a>
      ))}
    </div>
  );
}

export default Allvideos;
