import User from "../models/user.model.js";

export const addFavorite = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user.favorites.includes(req.params.productId)) {
    user.favorites.push(req.params.productId);
    await user.save();
  }

  res.json({ message: "Added to favorites", favorites: user.favorites });
};

export const removeFavorite = async (req, res) => {
  const user = await User.findById(req.user._id);

  user.favorites = user.favorites.filter(
    (id) => id.toString() !== req.params.productId
  );

  await user.save();

  res.json({ message: "Removed from favorites", favorites: user.favorites });
};
