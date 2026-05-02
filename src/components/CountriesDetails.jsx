import React from 'react'
import { FaArrowLeft } from 'react-icons/fa6'

function CountriesDetails({ 
    countries, 
    selectedCountry, 
    setIsSelected,
    isDarkMode 
    }) {
    return (
        <div className='px-12 py-8 max-[376px]:px-6 w-full'>
            <div
            onClick={() => setIsSelected(false)}
                className={`${!isDarkMode ? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} shadow-sm py-3 px-4 rounded-md text-[16px]/[20px] ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} flex items-center justify-center w-30 mb-12 cursor-pointer`} >
                <FaArrowLeft />
                <p className='ml-2'>Back</p>
            </div>
            <div className='flex items-center gap-18 max-[801px]:flex-col max-[801px]:gap-14 max-[376px]:flex-col'>
                <div className='w-full flex-1'>
                    <img src={selectedCountry.flags.png} alt={selectedCountry.flags.alt} className='w-full h-95 max-[376px]:h-75' />
                </div>
                <div className='flex-1 w-full'>
                    <h2 className={`mb-6 font-extrabold ${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[18px]/[20px]`}>{selectedCountry.name.common}</h2>

                    <div className='flex items-start justify-between mb-14 gap-10'>
                        <div className='flex-1'>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Native Name: <span className='text-[hsl(0,0%,50%)]'>{selectedCountry.name.official}</span></p>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Population: <span className='text-[hsl(0,0%,50%)]'>{selectedCountry.population}</span></p>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Region: <span className='text-[hsl(0,0%,50%)]'>{selectedCountry.region}</span></p>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Sub Region: <span className='text-[hsl(0,0%,50%)]'>{selectedCountry.subregion}</span></p>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Capital: <span className='text-[hsl(0,0%,50%)]'>{selectedCountry.capital[0]}</span></p>
                        </div>

                        <div className='flex-1'>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Top Level Domain: <span className='text-[hsl(0,0%,50%)]'>{}</span></p>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Currencies:    
                                <span className='text-[hsl(0,0%,50%)] ml-1'>
                                    {
                                        Object.values(selectedCountry.currencies)
                                        .map((currency) => currency.name
                                        )
                                        .join(", ")
                                    }
                                </span>
                            </p>
                            <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>Languages: 
                                <span className='text-[hsl(0,0%,50%)] ml-1'>
                                    {
                                        Object.values(selectedCountry.languages)
                                        .map((language) => language
                                        )
                                        .join(", ")
                                    }
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className='w-full flex items-center'>
                        <p className={`${!isDarkMode ? 'text-[hsl(200,15%,8%)]' : 'text-[hsl(0,100%,100%)]'} text-[14px]/[24px]`}>
                            Border Countries: 
                        </p>
                        
                        <div className='flex flex-wrap gap-2 w-full'>
                            {
                                selectedCountry.borders?.map((b, index) => (<span key={index} className={`${!isDarkMode? 'bg-[hsl(0,100%,100%)]' : 'bg-[hsl(209,23%,22%)]'} shadow-sm py-1.5 px-5 rounded-sm`}>{b}
                                </span>))
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CountriesDetails