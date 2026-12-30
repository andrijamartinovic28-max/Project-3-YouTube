import { Link } from "react-router-dom";
import VIDEOS from "./../videos.json";

function Allvideos() {
  return (
    <div>
      {VIDEOS.map((video) => (
        <Link key={video.id} to={`/video/${video.id}`}>
          <img src={video.cover} alt={video.title} width={300} />
          <h3>{video.title}</h3>
        </Link>
      ))}
    </div>
  );
}

export default Allvideos;
