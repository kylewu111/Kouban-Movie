import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { useWatchlist } from "@/context/watchlistContext";
import { IMovie } from "@/types";

interface Props {
  movie: IMovie;
  category: string;
  className?: string;
}

const WatchlistButton = ({ movie, category, className = "" }: Props) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const saved = isInWatchlist(movie.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (saved) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie, category);
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={saved ? "从清单移除" : "添加到清单"}
      className={`text-white text-xl transition-colors duration-200 ${
        saved ? "text-primary" : "hover:text-primary"
      } ${className}`}
    >
      {saved ? <BsBookmarkFill /> : <BsBookmark />}
    </button>
  );
};

export default WatchlistButton;
