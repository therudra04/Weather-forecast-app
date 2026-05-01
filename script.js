const apiKeys = '1f2d063c04382d475d41df2fc5263bb3';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';
const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")

searchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value)
    }
})

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKeys}`);
    var data = await response.json();

    console.log(data)

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity+ "%";
    document.querySelector(".wind").innerHTML = data.wind.speed+ "km/h";

    if (data.weather[0].main === "Haze") {
        weatherIcon.src = "Assets/haze.png"
    }
    else if (data.weather[0].main === "Rain") {
        weatherIcon.src = "Assets/rain.png"
    }
    else if (data.weather[0].main === "Clouds") {
        weatherIcon.src = "Assets/clouds.png"
    }
    else if (data.weather[0].main === "Clear") {
        weatherIcon.src = "Assets/clear.png"
    }
    else if (data.weather[0].main === "Mist") {
        weatherIcon.src = "Assets/mist.png"
    }
    else if (data.weather[0].main === "Drizzle") {
        weatherIcon.src = "Assets/drizzle.png"
    }

}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})
checkWeather(searchBox.value);