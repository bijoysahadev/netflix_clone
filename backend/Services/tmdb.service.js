import axios from "axios"
import { ENV_VARS } from "../config/envVars.js";


export const fetchFromTMDB=async (url)=>{
// const url = 'https://api.themoviedb.org/3/account/24230581/favorite/tv?language=en-US&page=1&sort_by=created_at.asc';
const options = {

  headers: {
    accept: 'application/json',
   Authorization: `Bearer ${ENV_VARS.TMDB_API_KEY}`,
  } 
};
 const respose =await axios.get(url,options)
 if(respose.status!==200){
    throw new Error("Failed to fetch data from TMDB" + respose.statusText )
 }
return respose.data
}