import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  favoritos: string[];
  toggleFavorito: (id: string) => void;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoritos: [],
      toggleFavorito: (id) =>
        set((state) => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter((fav) => fav !== id)
            : [...state.favoritos, id],
        })),
    }),
    {
      name: "pulso-abierto-favoritos",
    }
  )
);