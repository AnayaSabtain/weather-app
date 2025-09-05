const apikey = "d6fd2161c08ca7b2ece51cbe4b0ccab0";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather");

async function checkWeather(city){
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp)
    + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == "cloud"){
        weatherIcon.src = "images/cloud"
    }if(data.weather[0].main == "mist"){
        weatherIcon.src = "images/mist"
    } if(data.weather[0].main == "clear"){
        weatherIcon.src = "images/clear"
    } if(data.weather[0].main == "drizzle"){
        weatherIcon.src = "images/drizzle"
    }if(data.weather[0].main == "rain"){
        weatherIcon.src = "images/rain"
    }
}

searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})
// checkWeather();
