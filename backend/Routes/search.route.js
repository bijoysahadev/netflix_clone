import exprres from "express"
import { getSeachHistory, removeItemFromSearchHistorry, searrchMovie, searrchPerson, searrchTv } from "../Controllers/search.controller.js"
const router=exprres.Router()
router.get("/person/:query",searrchPerson)
router.get("/movie/:query",searrchMovie)
router.get("/tv/:query",searrchTv)
router.get("/history",getSeachHistory)
router.delete("/history/:id",removeItemFromSearchHistorry)
export default router