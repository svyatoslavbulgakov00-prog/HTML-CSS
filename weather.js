const API_KEY = "22bec8cf0e54a3a4651c538bfbbc21b6";
const CITY = "Stary Oskol";

async function loadWeather() {
  try {
    document.getElementById("cityName").innerText = "Старый Оскол";

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${CITY}&units=metric&lang=ru&appid=${API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.list) {
      throw new Error("Нет данных от API");
    }

    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    const temps = [];
    const labels = [];

    const daily = data.list.filter((_, i) => i % 8 === 0).slice(0, 7);

    daily.forEach(day => {
      const date = new Date(day.dt_txt);
      const temp = Math.round(day.main.temp);

      temps.push(temp);
      labels.push(date.toLocaleDateString("ru-RU", { weekday: "short" }));

      const el = document.createElement("div");
      el.classList.add("forecast_item");

      el.innerHTML = `
        <p>${labels[labels.length - 1]}</p>
        <span>🌡</span>
        <p>${temp}°C</p>
      `;

      forecastDiv.appendChild(el);
    });

    drawChart(labels, temps);

  } catch (err) {
    console.log(err);
    document.getElementById("cityName").innerText = "Ошибка загрузки";
  }
}

function drawChart(labels, temps) {
  const ctx = document.getElementById("tempChart");

  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        data: temps,
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { display: false },
        y: { display: false }
      }
    }
  });
}

loadWeather();