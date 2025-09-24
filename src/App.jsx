
import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'


const countriesFetch = async() =>{
  const res = await fetch('https://openapi.programming-hero.com/api/all')
  return res.json()
}


function App() {
  
  const countriesPromise = countriesFetch()

  return (
    <>
      <Suspense fallback={<p>Countries are loading...</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
