import React from 'react'
import { useState, useEffect } from 'react'
import { FaSearch } from 'react-icons/fa'

function Countries({ 
    countries,
    setSelectedCountry,
    setIsSelected,
    isDarkMode
    }) {

    const [isOpen, setIsOpen] = useState(false)

    const [filterCountry, setFilterCountry] = useState(null)
    const [isFiltered, setIsFiltered] = useState(false)
    const [search, setSearch] = useState("")

    // Debounce hook
    const useDebounce = (value, delay) =>  {
        const [debounced, setDebounced] = useState(value);

        useEffect(() => {
            const timer = setTimeout(() => {
                setDebounced(value);
            }, delay);

            return () => clearTimeout(timer);

        }, [value, delay]);

        return debounced;
    }

    const debouncedSearch = useDebounce(search, 1000)

    const filteredCountries = countries.filter((country) => {
        const matchRegion = !filterCountry || country.region === filterCountry

        const matchSearch =
            country.name.common
                .toLowerCase()
                .includes(debouncedSearch.toLowerCase())

        return matchRegion && matchSearch
    })

    return (
        <div className=' w-full relative px-12 max-[376px]:px-6'>
            <div className='flex flex-col items-center justify-center py-8'>
                <div className='flex justify-between w-full max-[376px]:flex-col max-[376px]:gap-2 max-[376px]:items-center'>

                    {/* Search Countries */}
                    <div className={`max-w-80 shrink-0 flex items-center  ${!isDarkMode ? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} shadow-sm py-3 px-4 rounded-md text-[16px]/[20px]`}>
                        <FaSearch className={`${!isDarkMode ? 'text-[hsl(0,0%,50%)]' : 'text-[hsl(0,100%,100%)]'}`} />
                        <input
                            onChange={(e) => setSearch(e.target.value)}
                            value={search}
                            type="text" placeholder='Search for a country...' className={`ml-2 outline-none w-full ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'}`} />
                    </div>

                    <div className={`relative ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[20px]`}>
                        <button 
                            onClick={() => setIsOpen(prev => !prev)}
                            className={`${!isDarkMode? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} shrink-0 flex flex-col justify-center gap-1 rounded-md relative cursor-pointer`}>
                            <p className={`shadow-sm py-3 px-4 rounded-md`} >Filter by Region</p>
                        </button>
                        {
                            isOpen && ( 
                                <div 
                                    className={`absolute top-0 mt-12 w-full  ${!isDarkMode? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} shadow-sm py-3 px-4 rounded-md flex flex-col gap-2 cursor-pointer`}>
                                    <p onClick={() => {setFilterCountry(""); setIsOpen(false)}} className='opacity-70'>All</p>
                                    <p onClick={() => {setFilterCountry("Africa"); setIsOpen(false)}}>Africa</p>
                                    <p onClick={() => {setFilterCountry("Americas"); setIsOpen(false)}}>Americas</p>
                                    <p onClick={() => {setFilterCountry("Asia"); setIsOpen(false)}}>Asia</p>
                                    <p onClick={() => {setFilterCountry("Europe"); setIsOpen(false)}}>Europe</p>
                                    <p onClick={() => {setFilterCountry("Oceania"); setIsOpen(false)}}>Oceania</p>
                                    <p onClick={() => {setFilterCountry("Antarctic"); setIsOpen(false)}}>Artarctic</p>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-4 gap-15 mt-10 max-[376px]:mt-5 py-2.5 max-[1040px]:grid-cols-3 max-[801px]:grid-cols-2 max-[376px]:grid-cols-1'>
                {
                    filteredCountries.map((c, index) => (
                        <div 
                            key={index}
                            onClick={() => {setSelectedCountry(c), setIsSelected(true)}}
                            className={`max-w-65 h-85 max-[801px]:max-w-80 max-[801px]:h-100 ${!isDarkMode? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} shadow-sm rounded-md cursor-pointer`}>
                            <div className='rounded-t-md'>
                                <img src={c.flags.png} alt={c.flags.alt} className='w-65 h-40 max-[801px]:w-80 max-[801px]:h-55 rounded-t-md' />
                            </div>
                            <div className='p-6'>
                                <h3 className={`font-extrabold ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[16px]/[20px] mb-3`}>{c.name.common}</h3>
                                <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Population: <span className='text-[hsl(0,0%,50%)]'>{c.population}</span></p>
                                <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Region: <span className='text-[hsl(0,0%,50%)]'>{c.region}</span></p>
                                <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Capital: <span className='text-[hsl(0,0%,50%)]'>{c.capital[0]}</span></p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Countries