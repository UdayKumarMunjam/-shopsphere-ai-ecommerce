import cloudinary from "../config/cloudinary.js";

const deleteImage = async (
  public_id
) => {
  await cloudinary.uploader.destroy(
    public_id
  );
};

export default deleteImage;