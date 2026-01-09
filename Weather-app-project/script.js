document.addEventListener('DOMContentLoaded',()=>
{
    let city_input =document.getElementById("city-input");
    let button =document.getElementById("get-weather-btn");
    let weather_info =document.getElementById("weather-info");
    let error_message =document.getElementById("error-message");
    let city =document.getElementById("city-name");
    let tempurature =document.getElementById("temperature");
    let description =document.getElementById("description");

    const API_KEY = '5f56d525d1619d0a2cd2eac4ce55588e';

    button.addEventListener("click",async()=>
    {
        let city=city_input.value.trim();

        if(city==""){
            return;
        }
    try{
        const data = await fetchWeatherInfo(city);
        console.log("Inside try");
        showData(data);
        }
        catch(error){
            console.log("Error occured while fetching data"+error);
            ShowError();
        }
    })

    async function fetchWeatherInfo (city)
    {
        console.log("Inside fetch westher");
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const data=await fetch(url);
        const result=await data.json(); 
        console.log(result);
        return result;
    }

    function showData(data)
    {
        if(data){
            weather_info.classList.remove("hidden");
            error_message.classList.add("hidden");
        }
        else{
            ShowError();
        }
        const{main,name,weather}=data
        city.textContent=name;
        tempurature.textContent=`Tempurature= ${main.temp} C`
        description.textContent=`Weather= ${weather[0].description}`
    
    }

    function ShowError()
    {
        weather_info.classList.add("hidden");
         error_message.classList.remove("hidden");
    }

})