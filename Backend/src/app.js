const express = require("express")
const multer = require("multer")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")
const swagger = require("./swagger")

const app = express()
app.use(cors())
app.use(express.json())

const upload = multer({ storage: multer.memoryStorage() })

// Your Swagger UI Dashboard route
app.use("/api-docs", swagger)

/**
 * @openapi
 * components:
 *   schemas:
 *     Post:
 *       type: object
 *       required:
 *         - image
 *         - caption
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated MongoDB ID
 *         image:
 *           type: string
 *           description: Uploaded image URL
 *         caption:
 *           type: string
 *           description: Post caption
 */

/**
 * @openapi
 * /create-post:
 *   post:
 *     tags:
 *       - Image Api
 *     summary: Create a new post
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               caption:
 *                 type: string
 *     responses:
 *       201:
 *         description: Post Created Successfully
 *       400:
 *         description: Invalid Input Data
 */
app.post("/create-post", upload.single("image"), async (req, res) => {
    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
    return res.status(201).json({
        msg: "Post Created Successsfully ",
        post
    })
})

/**
 * @openapi
 * /posts:
 *   get:
 *     tags:
 *       - Image Api
 *     summary: Fetch all posts
 *     responses:
 *       200:
 *         description: Posts Fetched Successfully
 */
app.get("/posts", async (req, res) => {
    const posts = await postModel.find()
    return res.status(200).json({
        msg: "Post Fetched Successsfully ",
        posts
    })
})

module.exports = app
