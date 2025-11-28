import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product } from '@/types';
import { toast } from 'sonner';

interface WishlistState {
    items: Product[];
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
    toggleItem: (product: Product) => void;
    clearWishlist: () => void;
    getItemCount: () => number;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (product) => {
                const currentItems = get().items;
                const exists = currentItems.find((item) => item.id === product.id);

                if (!exists) {
                    set({ items: [...currentItems, product] });
                    toast.success("Added to wishlist");
                }
            },
            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }));
                toast.success("Removed from wishlist");
            },
            isInWishlist: (productId) => {
                return get().items.some((item) => item.id === productId);
            },
            toggleItem: (product) => {
                const isInList = get().isInWishlist(product.id);
                if (isInList) {
                    get().removeItem(product.id);
                } else {
                    get().addItem(product);
                }
            },
            clearWishlist: () => set({ items: [] }),
            getItemCount: () => {
                return get().items.length;
            },
        }),
        {
            name: 'wishlist-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
