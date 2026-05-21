const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m";

async function getCuaca() {
  try {

    const response = await fetch(API_URL);
    const data = await response.json();
    const times = data.hourly.time;
    const temperatures = data.hourly.temperature_2m;

    let tableRows = "";

    for (let i = 0; i < 10; i++) {
      tableRows += `
        <tr>
          <td>${times[i]}</td>
          <td>${temperatures[i]} °C</td>
        </tr>
      `;
    }

    document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
      <div style="padding:20px; font-family:Arial">

        <h1>Data Cuaca Jakarta</h1>

        <table border="1" cellpadding="10" cellspacing="0">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Suhu</th>
            </tr>
          </thead>

          <tbody>
            ${tableRows}
          </tbody>
        </table>

      </div>
    `;

  } catch (error) {

    document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
      <h2>Gagal mengambil data API</h2>
    `;

    console.error(error);
  }
}

getCuaca();