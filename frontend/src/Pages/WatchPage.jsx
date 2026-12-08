import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContentStore } from '../Store/Content'
import axios from 'axios'
import Navbar from '../Components/Navbar'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ReactPlayer from 'react-player'
import { ORIGINAL_IMG_BASE_URL } from '../utils/constants'
const WatchPage = () => {
  function formatReleaseDate(date) {
    return new Date(date).toLocaleDateString("en-US",{
        year:"numeric",
        month:"long",
        day:"numeric",

    })
  }

    const { id } = useParams()
    const [trailers, setTrailers] = useState([])
    const [currentTrailerIdx, setCurrentTrailerIdx] = useState(0)
    const [similarContent, setSimilarContent] = useState([])
    const [loading, setLoading] = useState(true)
    const [content, setContent] = useState({})
    const { contentType } = useContentStore()
    useEffect(() => {
        const getTrailers = async () => {
            try {
                const res = await axios.get(`/api/v1/${contentType}/${id}/trailers`)
                setTrailers(res.data.trailers)
            } catch (error) {
                if (error.message.includes("404")) {
                    setTrailers([])
                }

            }
        }
        getTrailers()
    }, [contentType, id])
    // console.log("trailer", trailers);

    useEffect(() => {
        const getSimilarContent = async () => {
            try {
                const res = await axios.get(`/api/v1/${contentType}/${id}/similar`)
                setSimilarContent(res.data.similar)
            } catch (error) {
                if (error.message.includes("404")) {
                    setSimilarContent([])
                }

            }
        }
        getSimilarContent()
    }, [contentType, id])
    useEffect(() => {
        const getContentDetails = async () => {
            try {
                const res = await axios.get(`/api/v1/${contentType}/${id}/details`)
                setContent(res.data.content)
            } catch (error) {
               console.log("details error:", error.response?.status, error.response?.data)
                if (error.message.includes("404")) {
                    setContent(null)
                }

            }
            finally {
                setLoading(false)
            }
        }
        getContentDetails()
    }, [contentType, id])


    const handleNext = () => {
        if (currentTrailerIdx < trailers.length - 1) setCurrentTrailerIdx(currentTrailerIdx + 1)
    }
    const handlePrev = () => {
        if (currentTrailerIdx > 0) setCurrentTrailerIdx(currentTrailerIdx - 1)
    }



    return (
        <div className='bg-black min-h-screen text-white' >
            <div className='mx-auto container px-4 py-8 h-fullu' >
                <Navbar />
                {
                    trailers.length > 0 && (
                        <div className='flex justify-between items-center mb-4' >
                            <button onClick={handlePrev}
                                className={`bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded ${currentTrailerIdx === 0 ? 'cursor-not-allowed opacity-50' : ''
                                    }`}
                                disabled={currentTrailerIdx === 0}
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button onClick={handleNext}
                                className={`bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded ${currentTrailerIdx === trailers.length - 1 ? 'cursor-not-allowed opacity-50' : ''
                                    }`}
                                disabled={currentTrailerIdx === trailers.length - 1}
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>)
                }
                <div className='aspect-video mb-8 p-2 sm:ppx-10 md:px-32 ' >
                    {
                        trailers.length > 0 && (<ReactPlayer controls={true} width={'100%'} height={'70vh'}  className='mx-auto overflow-hidden rounded-lg ' src={`https:////www.youtube.com/watch?v=${trailers[currentTrailerIdx].key}`} />)
                    }
                    {
                         trailers?.length===0 && (
                            <h2 className='text-xl text-center mt-5' >No Trailers avaliabe for {" "}
                            
                              <span className='font-bold text-red-600' >{content?.title || content?.name }</span>
                            </h2>
                          
                         )
                    }
                </div>
                {/* movie details */}
                <div className='flex flex-col md:flex-row items-center justify-between gap-20 max-w-6xl mx-auto ' >
                    <div className='mb-4 md:mb-0' >
                        <h2 className='text-5xl font-bold text-balance' >{content?.title  || content?.name }</h2>
                  <p className='mt-2 text-lg'>
							{formatReleaseDate(content?.release_date || content?.first_air_date)} |{" "}
							{content?.adult ? (
								<span className='text-red-600'>18+</span>
							) : (
								<span className='text-green-600'>PG-13</span>
							)}{" "}
						</p>
                        <p className='mt-4 text-lg' >{content?.overview}</p>
                    </div>
                    <img src={ORIGINAL_IMG_BASE_URL + content.poster_path} alt="Poster image"  
                    className={`max-h-[600px] rounded-md `}
                    
                    />
                </div>

            </div>
        </div>
    )
}

export default WatchPage