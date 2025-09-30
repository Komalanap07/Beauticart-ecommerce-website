import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { createProduct,getProducts } from "../controllers/ProductController.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../upload/images")),
  filename: (req, file, cb) => cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({ storage });

router.use("/images", express.static(path.join(__dirname, "../upload/images")));
router.post("/add", upload.single("img"), createProduct);
router.get("/all", getProducts);

export default router;
