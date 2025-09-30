const imagenesRanking = {
    "8va": {
      masculino: "img/8vamasculino.png",
      femenino: "img/8vafemenino.png"
    },
    "7ma": {
      masculino: "img/8vamasculino.png",
      femenino: "img/8vafemenino.png"
    },
    "6ta": {
      masculino: "img/6ta_masculino.png",
      femenino: "img/6ta_femenino.png"
    },
    "5ta": {
      masculino: "img/5ta_masculino.png",
      femenino: "img/5ta_femenino.png"
    },
    "4ta": {
      masculino: "img/4ta_masculino.png",
      femenino: "img/4ta_femenino.png"
    }
  };
  
  function mostrarCategoria(categoria) {
    const contenedor = document.getElementById("ranking-display");
    contenedor.innerHTML = `
      <div class="ranking-box">
        <h2>${categoria} Caballeros</h2>
        <img src="${imagenesRanking[categoria].masculino}" alt="Ranking ${categoria} Masculino">
      </div>
      <div class="ranking-box">
        <h2>${categoria} Femenino</h2>
        <img src="${imagenesRanking[categoria].femenino}" alt="Ranking ${categoria} Femenino">
      </div>
    `;
  }
  
  // Mostrar por defecto 8va al cargar
  document.addEventListener("DOMContentLoaded", () => {
    mostrarCategoria("8va");
  });
  
  function mostrarCategoria(categoria) {
    const contenedor = document.getElementById("ranking-display");
    
    if (!imagenesRanking[categoria]) {
        contenedor.innerHTML = "<p>Ranking no disponible para esta categoría.</p>";
        return;
    }
    
    contenedor.innerHTML = `
      <div class="ranking-box">
        <h2>${categoria} Caballeros</h2>
        <img src="${imagenesRanking[categoria].masculino || 'img/default.png'}" 
             alt="Ranking ${categoria} Masculino">
      </div>
      <div class="ranking-box">
        <h2>${categoria} Femenino</h2>
        <img src="${imagenesRanking[categoria].femenino || 'img/default.png'}" 
             alt="Ranking ${categoria} Femenino">
      </div>
    `;
}