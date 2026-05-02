import React from 'react'
import axios  from 'axios'
import { useEffect } from 'react'

function RestCountriesAPI() {

    useEffect(() => {
        const getCountries = async () => {
            const res = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags')

            const data = await res.json()
            console.log(data)
        }
    })

    return (
        <div>RestCountriesAPI</div>
    )
}

export default RestCountriesAPI