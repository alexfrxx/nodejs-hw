import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  secure: true,
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const saveFileToCloudinary = async (buffer, userId) => {
  const options = {
    overwrite: true,
    folder: 'notes-app/avatars',
    public_id: `avatar${userId}`,
    resource_type: 'image',
  };

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      options,
      (error, res) => {
        if (error) {
          return reject(error);
        }
        resolve(res);
      },
    );
    uploadStream.end(buffer);
  });
};
