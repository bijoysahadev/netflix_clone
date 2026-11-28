import express from "express"
import { getMovideDetauls, getMoviesByCategory, getMoviesTrailers, getSimilarMovies, getTrendingMovie } from "../Controllers/movie.controller.js"
const router=express.Router()
router.get("/trending",getTrendingMovie)
router.get("/:id/trailers",getMoviesTrailers)
router.get("/:id/details",getMovideDetauls)
router.get("/:id/similar",getSimilarMovies)
router.get("/:category",getMoviesByCategory)
export default router