import { useState } from "react";

function Card({ title }) {
  let [liked, setLiked] = useState(false);

  function toggleLiked() {
    setLiked(!liked);
  }
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "8px",
        padding: "16px",
        margin: "10px 0",
        maxWidth: "400px",
      }}
    >
      <h1>Movie Name: {title}</h1>
      <p>Status: {liked ? "Liked ❤️" : "Not Liked 🖤"}</p>
      <button onClick={toggleLiked}>{liked ? "Unlike" : "Like"}</button>
    </div>
  );
}

export default Card;
