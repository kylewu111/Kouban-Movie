import { useWatchlist } from "@/context/watchlistContext";
import { useGetShowQuery } from "@/services/TMDB";
import MovieCard from "@/common/MovieCard";
import { maxWidth } from "@/styles";
import { IWatchlistItem } from "@/types";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { BsTrash } from "react-icons/bs";

// 单个清单条目：需要根据 id 获取电影数据
const WatchlistEntry = ({ item }: { item: IWatchlistItem }) => {
  const { updateRating, updateNote, removeFromWatchlist } = useWatchlist();

  const { data: movie, isLoading } = useGetShowQuery({
    category: item.category,
    id: Number(item.id),
  });

  if (isLoading || !movie) return null;

  const handleStarClick = (star: number) => {
    updateRating(item.id, item.rating === star ? null : star);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <MovieCard movie={movie} category={item.category} />
        <button
          onClick={() => removeFromWatchlist(item.id)}
          aria-label="从清单移除"
          className="absolute top-1 left-1 bg-black/60 rounded-full p-1 text-white hover:text-red-400 transition-colors duration-200 text-sm"
        >
          <BsTrash />
        </button>
      </div>

      {/* 星星评分 */}
      <div className="flex gap-[2px] justify-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleStarClick(star)}
            aria-label={`评${star}星`}
            className="text-yellow-400 text-lg transition-transform duration-150 hover:scale-110"
          >
            {item.rating !== null && star <= item.rating ? (
              <AiFillStar />
            ) : (
              <AiOutlineStar />
            )}
          </button>
        ))}
      </div>

      {/* 备注输入框 */}
      <input
        type="text"
        defaultValue={item.note}
        placeholder="添加备注…"
        onBlur={(e) => updateNote(item.id, e.target.value)}
        className="w-full text-[12.5px] px-2 py-1 rounded bg-transparent border border-gray-600 dark:text-gray-300 text-gray-700 placeholder-gray-500 focus:outline-none focus:border-primary transition-colors duration-200"
      />
    </div>
  );
};

const Watchlist = () => {
  const { watchlist } = useWatchlist();

  return (
    <section className={`${maxWidth} pt-28 pb-12 min-h-screen`}>
      <h1 className="sm:text-3xl text-2xl font-extrabold dark:text-secColor text-black mb-8">
        我的观影清单
      </h1>

      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 mt-24 dark:text-gray-400 text-gray-500">
          <p className="text-lg">清单为空，快去收藏吧 🎬</p>
        </div>
      ) : (
        <div className="grid xl:grid-cols-6 lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 xs:grid-cols-3 grid-cols-2 gap-x-4 gap-y-6">
          {watchlist.map((item) => (
            <WatchlistEntry key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Watchlist;
