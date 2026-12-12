import exprres from "express"
import { getSeachHistory, removeItemFromSearchHistorry, searchMovie, searchPerson, searchTv,  } from "../Controllers/search.controller.js"
const router=exprres.Router()
router.get("/person/:query",searchPerson
)
router.get("/movie/:query",searchMovie)
router.get("/tv/:query",searchTv)
router.get("/history",getSeachHistory)
router.delete("/history/:id",removeItemFromSearchHistorry)
export default router