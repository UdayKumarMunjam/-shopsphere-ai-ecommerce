import cloudinary from "../config/cloudinary.js";

const uploadImage = async (
  image
) => {
  const result =
    await cloudinary.uploader.upload(
      image,
      {
        folder:
          "smart-commerce-hub/products",
      }
    );

  return {
    url: result.secure_url,
    public_id: result.public_id,
  };
};

export default uploadImage;