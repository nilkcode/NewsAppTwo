import React,{useState, useEffect} from 'react'
import axios from 'axios';
import MovieCard from './MovieCard';




const MovieList = () => {
     const [page, setPage] = useState(1)  // FOR THE NUMBER OF FROM TMDB
     const [data, setData] = useState([]) // STORING THE DATA INSIDE data
     const [loading, setLoading] = useState(false)
  const apiKey =  ``
 
    const fetchMovieData = async () => {debugger
        
        const url = `https://newsapi.org/v2/top-headlines?q=trump&page=${page}&pageSize=10&apiKey=${apiKey}`
        const response = await axios.get(url, {
            headers: {
                Authorization: "Bearer API KEY",
                Accept: 'application/json',
            }
        });
        if (!response.ok) {
            setLoading(true)
            setTimeout(() => {
                setLoading(false)
            }, 3000)
        } else {
            const mergedArr = response.data.articles
            console.log(mergedArr)
            setData((preData) => [...preData, ...mergedArr])
            setLoading(false)
        }
    
        
    }

    function debaunce(func, duration){
        let timerId;
        return function(...args) {
             
            if(timerId) {
                clearTimeout(timerId)
            }

            timerId = setTimeout(() => {
                func(...args)
            },duration)

        }
    }


    const handleScroll = () => {
        if (document.body.scrollHeight - 300 < window.scrollY + window.innerHeight) {
            setLoading(true)
        }
    }




    useEffect(() => {
        fetchMovieData()
    }, [page])


    window.addEventListener("scroll", debaunce(handleScroll,500));


      useEffect(() => {
          if(loading == true) {
            setPage((prevPage) => prevPage + 1)
          }

    }, [loading])
  

   

    return (
    <>
       <div className="App">
                <header className="App-header" >
                    Top News
                </header>
                <div className="movieCardContainer">
                    {data.length > 1 &&
                        data.map((item, index) => {
                            return (
                                <MovieCard
                                    key={index}
                                    title={item.title}
                                    description={item.description}
                                    rating={item.rating}
                                    imageURL={item.urlToImage}
                                />
                            );
                        })}
                    {loading ? <p>Loading .....</p> : <p>NO DATA FOUND</p>}
                </div>
        </div>
    </>
  )
}

export default MovieList