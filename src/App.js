import {Switch, Route} from 'react-router-dom'

import {useState} from 'react'

import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import Searched from './components/Searched'
import SingleMovie from './components/SingleMovie'

import SearchContext from './context/SearchContext'

import './App.css'

const App = () => {
  const [search, updateSearch] = useState('')

  return (
    <SearchContext.Provider value={{search, updateSearch}}>
      <Switch>
        <Route exact path="/" component={Popular} />
        <Route exact path="/top-rated" component={TopRated} />
        <Route exact path="/upcoming" component={Upcoming} />
        <Route exact path="/searched" component={Searched} />
        <Route exact path="/movies/:id" component={SingleMovie} />
      </Switch>
    </SearchContext.Provider>
  )
}

export default App
