const cityInput = document.getElementById("city");
const result = document.getElementById("result");

cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = cityInput.value.trim();
    const apiKey = "5ab63370d14cb3ebcf21364774191853";

    if (city === "") {
        result.innerHTML = `<p class="error">❌ Please enter a city name.</p>`;
        return;
    }

    result.innerHTML=`<div class="loader"></div><p>Loading...</p>`;

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        changeBackground(data.weather[0].main);
        function changeBackground(weather){

          if(weather==="Clear"){
            document.body.style.background =
            "linear-gradient(135deg,#56CCF2,#2F80ED)";
          }

          else if(weather==="Clouds"){
            document.body.style.background =
            "linear-gradient(135deg,#BDC3C7,#2C3E50)";
          }

          else if(weather==="Rain"){
            document.body.style.background =
            "linear-gradient(135deg,#4B79A1,#283E51)";
          }

          else if(weather==="Snow"){
            document.body.style.background =
            "linear-gradient(135deg,#E6DADA,#274046)";
           }

          else{
            document.body.style.background =
            "linear-gradient(135deg,#74ebd5,#ACB6E5)";
          }
        }

        if (Number(data.cod) !== 200)  {
            result.innerHTML = `
                <p class="error">
                    ❌ City not found.<br>
                    Please check the spelling.
                </p>
            `;
            return;
        }

        const icon = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

        const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        result.innerHTML = `
            <img src="${iconUrl}" alt="Weather Icon">

            <h2>${data.name}, ${data.sys.country}</h2>

            <p>🌡 <strong>Temperature:</strong> ${data.main.temp} °C</p>

            <p>🤗 <strong>Feels Like:</strong> ${data.main.feels_like} °C</p>

            <p>☁️ <strong>Condition:</strong> ${data.weather[0].main}</p>

            <p>💧 <strong>Humidity:</strong> ${data.main.humidity}%</p>

            <p>🌬 <strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>

            <p>🌡 <strong>Pressure:</strong> ${data.main.pressure} hPa</p>

            <p>👁 <strong>Visibility:</strong> ${data.visibility / 1000} km</p>

            <p>🌅 <strong>Sunrise:</strong> ${sunrise}</p>

            <p>🌇 <strong>Sunset:</strong> ${sunset}</p>
        `;

    } catch (error) {

        result.innerHTML = `
            <p class="error">
                ⚠ Unable to fetch weather data.<br>
                Please check your internet connection.
            </p>
        `;

        console.error(error);
    }
}