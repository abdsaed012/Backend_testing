import cloudinary from "../utils/cloudinary.js";

export const uploadFile = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file found" });
  }

  const stream = cloudinary.uploader.upload_stream(
    {
      folder: "Abdsaed folder",
      resource_type: "auto",
    },
    (err, result) => {
      if (err) return next(err);

      return res.status(201).json({
        success: true,
        fileUrl: result.secure_url,
      });
    },
  );

  stream.end(req.file.buffer);
};
