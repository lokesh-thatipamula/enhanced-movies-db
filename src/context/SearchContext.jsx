import React from 'react'

const SearchContext = React.createContext({
  search: '',
  updateSearch: () => {},
})

export default SearchContext
