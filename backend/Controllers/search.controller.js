import { User } from "../Models/user.model.js";
import { fetchFromTMDB as fecthFrromTMDB } from "../Services/tmdb.service.js";

export async function searrchPerson ( req,res) {
    const{query}=req.params
    try {
     const response=await fecthFrromTMDB( `https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=en-US&page=1`) 
     if(response.results.length===0){
        return res.status(404).send(null)
     }  

    await User.findByIdAndUpdate(req.user._id,{
        $push:{
            searchHistory:{
                id:response.results[0].id,
                image:response.results[0].profile_path,
                title:response.results[0].name,
                searrrchType:"person",
                "createdAt":new Date ()
            }
        }
     })

     res.status(200).json({success:true,content:response.results})
    } catch (error) {
        console.log("Error in searchPerrrson controller",error.message);
        res.status(500).json({success:false,message:"Interrnal Server Error"})
    }
 
}
export async function searrchMovie ( req,res) {
    const{query}=req.params
    try {
     const response=await fecthFrromTMDB( `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`) 
       if(response.results.length===0){
        return res.status(404).send(null)
     
      
     } 
  
            await User.findByIdAndUpdate(req.user._id,{
        $push:{
            searchHistory:{
                id:response.results[0].id,
                image:response.results[0].poster_path,
                title:response.results[0].title,
                searrrchType:"movie",
                "createdAt":new Date ()
            }
        }
     })
        res.status(200).json({success:true,content:response.results})
    } catch (error) {
          console.log("Error in searchMovie controller",error.message);
        res.status(500).json({success:false,message:"Interrnal Server Error"})
    }
}
export async function searrchTv ( req,res) {
    const{query}=req.params
    try {
        const response=await fecthFrromTMDB( `https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=en-US&page=1`)  
           if(response.results.length===0){
        return res.status(404).send(null)
     }  
          
            await User.findByIdAndUpdate(req.user._id,{
        $push:{
            searchHistory:{
                id:response.results[0].id,
                image:response.results[0].poster_path,
                title:response.results[0].name,
                searrrchType:"tv",
                "createdAt":new Date ()
            }
        }
     })
     res.status(200).json({success:true,content:response.results})
    } catch (error) {
         console.log("Error in searchTv controller",error.message);
        res.status(500).json({success:false,message:"Interrnal Server Error"})
    }
}
export async function getSeachHistory (req,res) {
    try {
        res.status(200).json({success:false,content:req.user.searchHistory})
    } catch (error) {
        res.status(500).json({success:false,messgae:"Intenral Serrrver Error"})
    }
}
export async function removeItemFromSearchHistorry(req,res) {
    let{id}=req.params
    id=parseInt(id)
    try {
        await User.findByIdAndDelete (req.user._id,{
            $pull:{
                searchHistory:{id:id},
            }
        })
        res.status(200).json({success:true,message:"Items remove the from the search history"})
    } catch (error) {
        console.log("Error in removeItemFromSearchHistory contrroller",error.message);
        res.status(500).json({sucess:"false",message:"Internal server errorr"})
        
    }
}