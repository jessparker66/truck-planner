const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const button = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast() {
    const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;

    console.log(url);

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

        results.textContent = "";

    for (let i = 0; i < data.daily.time.length; i++) {
    const row = document.createElement("li");
    row.className = "list-group-item";
    row.textContent = `${data.daily.time[i]}: high ${data.daily.temperature_2m_max[i]}°F, ${data.daily.precipitation_probability_max[i]}% chance of rain`;
    results.appendChild(row);
    }
}

button.addEventListener("click", getForecast);