import express from "express"
import { getSimilarTvs, getTrendingTv, getTvDetauls, getTvsByCategory, getTvTrailers } from "../Controllers/tv.contrroller.js"

const router=express.Router()


router.get("/trending",getTrendingTv)
router.get("/:id/trailers",getTvTrailers)
router.get("/:id/details",getTvDetauls)
router.get("/:id/similar",getSimilarTvs)
router.get("/:category",getTvsByCategory)


export default router