import React, { useContext, useState } from "react";
import { getWatchlist, saveWatchlist } from "@/utils/helper";
import type { IWatchlistItem, IMovie } from "../types";

interface WatchlistContextType {
  watchlist: IWatchlistItem[];
  addToWatchlist: (movie: IMovie, category: string) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
  updateRating: (id: string, rating: number | null) => void;
  updateNote: (id: string, note: string) => void;
}

const context = React.createContext<WatchlistContextType>({
  watchlist: [],
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
  isInWatchlist: () => false,
  updateRating: () => {},
  updateNote: () => {},
});

interface Props {
  children: React.ReactNode;
}

const WatchlistProvider = ({ children }: Props) => {
  const [watchlist, setWatchlist] = useState<IWatchlistItem[]>(getWatchlist);

  const addToWatchlist = (movie: IMovie, category: string) => {
    const newItem: IWatchlistItem = {
      id: movie.id,
      category: category as "movie" | "tv",
      addedAt: Date.now(),
      rating: null,
      note: "",
    };
    const updated = [newItem, ...watchlist];
    setWatchlist(updated);
    saveWatchlist(updated);
  };

  const removeFromWatchlist = (id: string) => {
    const updated = watchlist.filter((item) => item.id !== id);
    setWatchlist(updated);
    saveWatchlist(updated);
  };

  const isInWatchlist = (id: string) => {
    return watchlist.some((item) => item.id === id);
  };

  const updateRating = (id: string, rating: number | null) => {
    const updated = watchlist.map((item) =>
      item.id === id ? { ...item, rating } : item
    );
    setWatchlist(updated);
    saveWatchlist(updated);
  };

  const updateNote = (id: string, note: string) => {
    const updated = watchlist.map((item) =>
      item.id === id ? { ...item, note } : item
    );
    setWatchlist(updated);
    saveWatchlist(updated);
  };

  return (
    <context.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        updateRating,
        updateNote,
      }}
    >
      {children}
    </context.Provider>
  );
};

export default WatchlistProvider;

export const useWatchlist = () => {
  return useContext(context);
};
