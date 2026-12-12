// Safely writes a JSON value to localStorage.
// Skips undefined values so the string "undefined" is never stored.
const writeStorage = (key, value) => {
  if (value === undefined) return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage can be full or blocked (private mode): fail silently but log it
    console.error(`Failed to write "${key}" to localStorage:`, error);
  }
};

export function UpdateFavoriteStorage(favoriteItems) {
  writeStorage("FavoriteStorage", favoriteItems);
}

export function UpdateCartItemsStorage(cartItems) {
  writeStorage("CartItemsStorage", cartItems);
}
