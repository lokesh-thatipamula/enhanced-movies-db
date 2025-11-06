import {useState, useEffect} from 'react'

import {Link} from 'react-router-dom'

import Loader from 'react-loader-spinner'

import Navbar from '../Navbar'

const API_KEY = '7a60f8edd0685e4d23f9aa7f7e8075d3'

const TopRated = () => {
  const [apiStatus, setApiStatus] = useState('loading')

  const [initialData, updateInitialData] = useState({allMovies: [], maxPage: 1})
  const [currentPage, updateCurrentPage] = useState(1)

  useEffect(() => {
    const getTopRatedMovies = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${currentPage}`,
      )

      if (response.ok === true) {
        setApiStatus('success')
        const data = await response.json()
        updateInitialData({allMovies: data.results, maxPage: data.total_pages})
      }
    }
    getTopRatedMovies()
  }, [currentPage])

  const decreasePage = () => {
    if (currentPage > 1) {
      updateCurrentPage(currentPage - 1)
    }
  }

  const increasePage = () => {
    if (currentPage < initialData.maxPage) {
      updateCurrentPage(currentPage + 1)
    }
  }

  switch (apiStatus) {
    case 'loading':
      return (
        <>
          <Navbar />
          <Loader type="TailSpin" color="#0b69ff" height="50" width="50" />
        </>
      )

    case 'success':
      return (
        <>
          <Navbar />
          <ul className="movies-container">
            {initialData.allMovies.map(each => (
              <li className="movie-tile" key={each.id}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${each.poster_path}`}
                  alt={each.title}
                />
                <h1>{each.title}</h1>
                <div className="rating-and-view-details">
                  <p>{each.vote_average}</p>
                  <Link to={`/movies/${each.id}`}>
                    <button className="bttn" type="button">
                      View Details
                    </button>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <div className="page-btns-container">
            <button
              onClick={decreasePage}
              className="page-control-button"
              type="button"
            >
              Prev
            </button>
            <p>{currentPage}</p>
            <button
              onClick={increasePage}
              className="page-control-button"
              type="button"
            >
              Next
            </button>
          </div>
        </>
      )

    default:
      return null
  }
}

export default TopRated
