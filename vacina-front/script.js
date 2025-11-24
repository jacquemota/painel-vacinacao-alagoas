// URL da sua API
const API_BASE_URL = "http://localhost:3000";

// Rotas da API (como está no Swagger)
const CITIES_PATH = "/v1/cities";
const VACCINATION_PATH = "/v1/vaccination-points";

const citySelect = document.getElementById("citySelect");
const pointsContainer = document.getElementById("pointsContainer");

let loadedCities = [];

// Carrega cidades da API
async function loadCities() {
  try {
    console.log("Carregando cidades de:", API_BASE_URL + CITIES_PATH);

    const response = await fetch(API_BASE_URL + CITIES_PATH);

    console.log("Status da resposta /v1/cities:", response.status);

    if (!response.ok) {
      throw new Error("Resposta não OK: " + response.status);
    }

    const cities = await response.json();
    console.log("Cidades recebidas:", cities);

    loadedCities = cities;

    if (!Array.isArray(cities) || cities.length === 0) {
      citySelect.innerHTML =
        '<option value="">Nenhuma cidade cadastrada</option>';
      return;
    }

    citySelect.innerHTML = '<option value="">Selecione</option>';

    cities.forEach((city) => {
      const option = document.createElement("option");
      option.value = city.id;
      option.textContent = `${city.name} - ${city.state}`;
      citySelect.appendChild(option);
    });
  } catch (error) {
    console.error("Erro em loadCities:", error);
    citySelect.innerHTML = '<option value="">Erro ao carregar</option>';
  }
}

function getCityNameById(cityId) {
  const city = loadedCities.find((c) => String(c.id) === String(cityId));
  return city ? city.name : "Cidade selecionada";
}

// Carrega pontos de vacinação
async function loadVaccinationPoints(cityId) {
  if (!cityId) {
    pointsContainer.innerHTML =
      "<p>Escolha uma cidade para ver os pontos de vacinação.</p>";
    return;
  }

  pointsContainer.innerHTML = "<p>Carregando pontos...</p>";

  try {
    const url = `${API_BASE_URL}${VACCINATION_PATH}/${cityId}`;
    console.log("Buscando pontos em:", url);

    const response = await fetch(url);
    console.log("Status da resposta /v1/vaccination-points:", response.status);

    if (!response.ok) {
      throw new Error("Resposta não OK: " + response.status);
    }

    const payload = await response.json();
    console.log("Payload pontos:", payload);

    const vaccinationPoints = Array.isArray(payload)
      ? payload
      : payload.vaccinationPoints || payload.data || [];

    const cityName = getCityNameById(cityId);

    if (!vaccinationPoints || vaccinationPoints.length === 0) {
      pointsContainer.innerHTML = `<p>Não há pontos cadastrados para <strong>${cityName}</strong>.</p>`;
      return;
    }

    pointsContainer.innerHTML = "";
    const header = document.createElement("p");
    header.innerHTML = `Pontos de vacinação em <strong>${cityName}</strong>:`;
    pointsContainer.appendChild(header);

    vaccinationPoints.forEach((point) => {
      const div = document.createElement("div");
      div.className = "point-card";

      div.innerHTML = `
        <h3>${point.name}</h3>
        <p class="meta">📍 ${point.address}</p>
        <p class="meta">📞 ${point.phone || "Telefone não informado"}</p>
        <p class="meta">⏰ ${point.openingHours || "Horário não informado"}</p>
      `;

      pointsContainer.appendChild(div);
    });
  } catch (error) {
    console.error("Erro em loadVaccinationPoints:", error);
    pointsContainer.innerHTML = "<p>Erro ao carregar pontos de vacinação.</p>";
  }
}

citySelect.addEventListener("change", (event) => {
  const cityId = event.target.value;
  loadVaccinationPoints(cityId);
});

// Inicia carregando as cidades
loadCities();
