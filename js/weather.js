const apiKey = "8273aa9b87294ee089f20446262604"; // ideally would not be hard coded

const url = `https://api.worldweatheronline.com/premium/v1/weather.ashx?key=${apiKey}&q=Liberty,MO&format=json&num_of_days=5&tp=24`;

fetch(url)
    .then(res => res.json())
    .then(data => {

        const current = data.data.current_condition[0];
        const forecast = data.data.weather;

        // Update current weather
        document.getElementById("temp").innerText = current.temp_F;
        document.getElementById("condition").innerText =
            current.weatherDesc[0].value;

        // Update forecast
        const forecastBox = document.getElementById("forecast");
        forecastBox.innerHTML = "";

        forecast.forEach(day => {
            const date = new Date(day.date);

            const dayName = date.toLocaleDateString("en-US", {
                weekday: "short"
            });

            forecastBox.innerHTML += `
                <div class="forecast-day">
                    <h4>${dayName}</h4>
                    <p>H: ${day.maxtempF}°</p>
                    <p style="color:#aaa">L: ${day.mintempF}°</p>
                </div>
            `;
        });

    })

    .catch(err => {
        console.error(err);
        document.getElementById("condition").innerText =
            "Failed to load weather.";
    });