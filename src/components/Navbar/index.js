import {Link} from 'react-router-dom'

import SearchContext from '../../context/SearchContext'

import './index.css'

const Navbar = () => (
  <SearchContext.Consumer>
    {value => {
      const {search, updateSearch} = value

      const onSearch = evt => {
        updateSearch(evt.target.value)
      }

      return (
        <nav>
          <h1>movieDB</h1>
          <Link to='/'>
            <button className='nav-buttons' type='button'>
              Popular
            </button>
          </Link>
          <Link to='/top-rated'>
            <button className='nav-buttons' type='button'>
              Top Rated
            </button>
          </Link>
          <Link to='upcoming'>
            <button className='nav-buttons' type='button'>
              Upcoming
            </button>
          </Link>
          <div>
            <input value={search} onChange={onSearch} type='textbox' />
            <Link to='/searched'>
              <button type='button'>search</button>
            </Link>
          </div>
        </nav>
      )
    }}
  </SearchContext.Consumer>
)

export default Navbar
