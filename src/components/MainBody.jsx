import React from 'react'
import Countries from './Countries'
import CountriesDetails from './CountriesDetails'
import { useState } from 'react'
import { FaMoon } from 'react-icons/fa'

function MainBody({ 
    countries,
    isDarkMode,
    setIsDarkMode
    }) {

    const [selectedCountry, setSelectedCountry] = useState(null)
    const [isSelected, setIsSelected] = useState(false)

    return (
        <div className='w-full'>
            <header className={`sticky z-1000 top-0 w-full py-2.5 px-12 flex items-center justify-between shadow-sm ${!isDarkMode? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} max-[376px]:px-6`}>
                <h2 className={`font-extrabold text-[18px]/[20px] ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'}`}>Where in the world?</h2>
                <div
                onClick={() => setIsDarkMode(prev => !prev)}
                    className='flex items-center cursor-pointer'>
                    <FaMoon className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'}`} />
                    <p className={`text-[14px]/[20px] ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} font-semibold ml-2`}>Dark Mode</p>
                </div>
            </header>

            {!isSelected && (
                <Countries 
                    countries={countries} 
                    setSelectedCountry={setSelectedCountry}
                    setIsSelected={setIsSelected}
                    isDarkMode={isDarkMode}
                />
            )}

            {isSelected && (
                <CountriesDetails 
                    countries={countries} 
                    selectedCountry={selectedCountry}
                    setIsSelected={setIsSelected}
                    isDarkMode={isDarkMode}
                />
            )}
        </div>
    )
}

export default MainBody