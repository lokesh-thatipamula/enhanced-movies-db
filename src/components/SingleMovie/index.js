import {useState, useEffect} from 'react'

import Loader from 'react-loader-spinner'

import Navbar from '../Navbar'

import './index.css'

const API_KEY = '7a60f8edd0685e4d23f9aa7f7e8075d3'

const SingleMovie = props => {
  const {match} = props
  const {params} = match
  const {id} = params

  const [apiStatus, setApiStatus] = useState('loading')

  const [initialData, updateInitialData] = useState({
    movieDetails: {genres: []},
    castDetails: [],
  })

  useEffect(() => {
    const getSingleMovieDetails = async () => {
      const response1 = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-`,
      )
      const response2 = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-`,
      )

      const data1 = await response1.json()
      const data2 = await response2.json()

      if (response1.ok === true && response2.ok === true) {
        setApiStatus('success')
        updateInitialData({movieDetails: data1, castDetails: data2.cast})
      }
    }
    getSingleMovieDetails()
  }, [id])

  const {movieDetails, castDetails} = initialData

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
          <div className="movie-details-container">
            <h1>{movieDetails.title}</h1>
            <img
              src={`https://image.tmdb.org/t/p/original${movieDetails.poster_path}`}
              alt={movieDetails.title}
            />
            <div className="d-flex">
              <p>{movieDetails.vote_average}</p>
              <p>{movieDetails.runtime}min</p>
              <p>{movieDetails.release_date}</p>
            </div>
            <ul className="d-flex">
              {movieDetails.genres.map(each => (
                <li key={each.id}>{each.name}</li>
              ))}
            </ul>
            <p>{movieDetails.overview}</p>
            <ul className="cast-details-container">
              {castDetails.map(each => (
                <li className="cast-tile" key={each.id}>
                  <img
                    src={`https://image.tmdb.org/t/p/original${each.profile_path}`}
                    alt={each.name}
                  />
                  <h2>{each.name}</h2>
                  <p>{each.character}</p>
                </li>
              ))}
            </ul>
          </div>
        </>
      )
    default:
      return null
  }
}

export default SingleMovie
