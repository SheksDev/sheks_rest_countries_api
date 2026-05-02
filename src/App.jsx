import './App.css'
import { useState, useEffect, useRef } from 'react'
import MainBody from './components/MainBody'
import axios from 'axios'

function App() {
  const [countries, setCountries] = useState([])
  const [isLoading, setisLoading] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const getCountries = async () => {
      try {
        const { data } = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags,currencies,languages,capital,region,subregion,population,borders')

        setCountries(data)
      } catch(error) {
        console.error(error)
      } finally {
        setisLoading(false)
      }
    }
    getCountries()
  }, [])

  // if(isLoading) return <div className='w-18 h-18 rounded-full border-8 border-[hsl(0,0%,50%)] border-t-[hsl(200,15%,8%)]'></div>

  return (
    <div className={`flex flex-col items-center justify-center relative max-w-360 min-h-screen ${!isDarkMode ? 'bg-[hsl(0,0%,99%)]' : 'bg-[hsl(207,26%,17%)]'}`}>
      {isLoading 
      ? 
        <div className={`w-18 h-18 rounded-full border-8 border-[hsl(0,0%,50%)] border-t-[hsl(200,15%,8%)] absolute top-50 animate-spin`}></div> 
      : <MainBody 
          countries={countries} 
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />}
    </div>
  )
}

export default App
