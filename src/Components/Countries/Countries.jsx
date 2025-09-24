import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const [count, setCount] = useState(0)
    const [visitedCountries, setVisitedCountries] = useState([])

    const [visitedFlags, setVisitedFlags] = useState([])
    

    const handleCount = (visited,country) =>{
        
        if(!visited){
            setCount(count+1)
            
        }
        else{
            setCount(count-1)
        }
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries)
    }

    const handleVisitedFlag = (flags) =>{
        const newVisitedFlags = [...visitedFlags, flags]
        setVisitedFlags(newVisitedFlags)
    }

    const countriesData = use(countriesPromise)
    const countries = countriesData.countries


    
    return (
        <div>
            <h1>In the Countries</h1>
            <h3>Total Country Visited : {count}</h3>
            <h3>Visited : {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country =>  
                    <li>{country.name.common}</li>
                )
                }
            </ol>

            <div className='flag-style'>
                {
                    visitedFlags.map(flag => 
                    <img src={flag} alt="" />
                    )
                }
            </div>


            <div className='countries'>
                {
                countries.map(country => <Country 
                    key={country.cca3.cca3}
                    country={country}
                    handleCount={handleCount}
                    handleVisitedFlag={handleVisitedFlag}
                    >
                    </Country>)
                }
            </div>
            
        </div>
    );
};

export default Countries;