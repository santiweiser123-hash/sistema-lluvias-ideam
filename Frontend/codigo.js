function login(e) {
  e.preventDefault();
  const user = document.getElementById("usuario").value;
  const pass = document.getElementById("clave").value;
  const mensaje = document.getElementById("mensaje");
  if (user === "ideam" && pass === "1234%") {
    window.location.href = "Principal.html";
  } else {
    mensaje.textContent = "Credenciales incorrectas.";
  }
}
iniciarcamara();

let chartInstance = null;

async function mostrarDatos(tipo) {
  const res = await fetch(`http://localhost:4000/${tipo}`);
  const datos = await res.json();
  const tabla = document.getElementById("tabla");

  tabla.innerHTML =
    "<tr><th>Mes</th><th>Valor</th></tr>" +
    datos.map((d) => `<tr><td>${d.mes}</td><td>${d.valor}</td></tr>`).join("");
  const ctx = document.getElementById("grafica");

  if (chartInstance) {
    chartInstance.destroy(); // destruir gráfica anterior
  }
  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: datos.map((d) => d.mes),
      datasets: [
        {
          label: tipo,
          data: datos.map((d) => d.valor),
          backgroundColor: "rgba(255, 159, 64, 0.7)",
        },
      ],
    },
  });
}

function exportarExcel() {
  const tabla = document.getElementById("tabla");
  const wb = XLSX.utils.table_to_book(tabla, { sheet: "Datos" });
  XLSX.writeFile(wb, "datos.xlsx");
}

//FUNCION PARA PRENDER LA CAMARA
function iniciarcamara() {
  const video = document.getElementById("video");
  navigator.mediaDevices
    .getUserMedia({ video: true })
    .then((stream) => {
      video.srcObject = stream;
    })
    .catch((error) => {
      console.error("No se encontro una camara disponible", error);
    });
}

//FUNCION PARA TOMAR LA FOTO
function tomarfoto() {
  const video = document.getElementById("video");
  const canvas = document.getElementById("canvas");
  const foto = document.getElementById("foto");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);

  foto.src = canvas.toDataURL("image/png");
}
