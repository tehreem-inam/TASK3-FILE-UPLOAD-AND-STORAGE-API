import { uploadOnCloudinary } from "../utils/cloudinary.js";
import fs from "fs";
import File from "../model/file.model.js";
export const uploadFile = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    let savedFiles = [];
    for (const file of req.files) {
      //upload file to cloudinary
      const cloudinaryResponse = await uploadOnCloudinary(file.path);
      if (!cloudinaryResponse) {
        return res
          .status(400)
          .json({ message: "Failed to upload file to Cloudinary" });
      }
      //save metadata to db
      const fileData = await File.create({
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        cloudinaryUrl: cloudinaryResponse.secure_url,
      });
      savedFiles.push(fileData);
    }
    res
      .status(200)
      .json({ message: "File uploaded successfully", data: savedFiles });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error uploading file", error: error.message });
  }
};

export const getFiles = async (req, res) => {
  try {
    const files = await File.find({}).sort({ uploadedAt: -1 });
    res
      .status(200)
      .json({ message: "Files fetched successfully", data: files });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error fetching files", error: error.message });
  }
};

