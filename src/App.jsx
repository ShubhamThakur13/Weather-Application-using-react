import axios from 'axios'
import {useState, useEffect} from 'react'

const App = () => {

  const [CityName, setCityName] = useState(null)
  const [coordinates, setcoordinates] = useState(null)
  const [isdataget, setisdataget] = useState(false)
  const [Loding, setLoding] = useState(false)

    let getcoordinates = async(city) =>{
    try{
    let res = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    let data = (res.data.results[0])
    setcoordinates(data)
    }
    catch(err){
      console.error(err);
    }
  }


  let getweather = async() =>{
    let response = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current=temperature_2m`);
    setisdataget (response.data.current.temperature_2m);  
    console.log(response.data.current.temperature_2m);
    
    setLoding(false)
  }

useEffect(() => {
  if(coordinates){
    getweather();
  }
}, [coordinates])



  let handletemperature = () =>{
    getcoordinates(CityName);
  }


  // fetchweatherdata()
  return (
    <div>
      <input type="text" 
      onChange={(e)=>setCityName(e.target.value)
      }/>
      <button onClick={() => {
        handletemperature()
        setLoding(true)
      }}>Temperature</button>
      <br />
 {isdataget && <h1>Temperature is {isdataget}</h1> || Loding && <h1>Loding...</h1>}
    </div>
  )
}

export default App
