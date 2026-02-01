"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";

interface WishlistContextValue {
  items: string[];
  isInWishlist: (productId: string) => boolean;
  toggle: (productId: string) => void;
}

const STORAGE_KEY = "khon-masks-wishlist";

const WishlistContext = createContext<WishlistContextValue | null>(null);

function loadLocalWishlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveLocalWishlist(items: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage unavailable
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [items, setItems] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate: load from localStorage first, then sync from API if logged in
  useEffect(() => {
    const local = loadLocalWishlist();
    setItems(local);
    setHydrated(true);
  }, []);

  // Sync with server when authenticated
  useEffect(() => {
    if (status !== "authenticated" || !hydrated) return;

    async function syncWishlist() {
      try {
        const response = await fetch("/api/wishlist");
        if (response.ok) {
          const data = await response.json();
          const serverItems = (data.wishlist ?? []) as string[];

          // Merge local + server, deduplicate
          const local = loadLocalWishlist();
          const merged = Array.from(new Set([...serverItems, ...local]));

          setItems(merged);
          saveLocalWishlist(merged);

          // Push any local-only items to server
          const localOnly = local.filter((id) => !serverItems.includes(id));
          for (const productId of localOnly) {
            await fetch("/api/wishlist", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ productId }),
            });
          }
        }
      } catch {
        // Use local data on failure
      }
    }

    syncWishlist();
  }, [status, hydrated]);

  // Persist to localStorage after hydration
  useEffect(() => {
    if (hydrated) {
      saveLocalWishlist(items);
    }
  }, [items, hydrated]);

  const toggle = useCallback(
    (productId: string) => {
      setItems((prev) => {
        const exists = prev.includes(productId);
        const updated = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];

        // Sync with server if logged in
        if (session?.user) {
          const method = exists ? "DELETE" : "POST";
          fetch("/api/wishlist", {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId }),
          }).catch(() => {
            // Revert on failure
          });
        }

        return updated;
      });
    },
    [session]
  );

  const isInWishlist = useCallback(
    (productId: string) => items.includes(productId),
    [items]
  );

  const value = useMemo<WishlistContextValue>(
    () => ({ items, isInWishlist, toggle }),
    [items, isInWishlist, toggle]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
