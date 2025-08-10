document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formulario-contacto");
  const mensaje = document.getElementById("mensaje-confirmacion");

  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault(); 
      formulario.reset();      
      mensaje.textContent = "¡Gracias por tu mensaje! Te responderemos pronto.";

      
      setTimeout(function () {
        mensaje.textContent = "";
      }, 5000);
    });
  }
});

function abrirModal(seccion) {
  const modal = document.getElementById("modal");
  const modalLabel = modal.querySelector(".modal-title");
  const modalTexto = document.getElementById("modal-texto");
  const modalImagen = document.getElementById("modal-imagen");

  let contenido = "";
  let titulo = "";
  let imagen = "";

  switch(seccion) {
    case 'mapas':
      titulo = " Mapas de Hallownest";
      contenido = `
      <div class="contenido-izquierda">
        <p><strong>Hollow Knight</strong> es un juego de exploración que premia la curiosidad. No hay marcadores de misión ni flechas que te guíen: debes construir tu propio camino.</p>
        <p>Los mapas se desbloquean parcialmente cuando encuentras a <strong>Cornifer</strong>, el simpático cartógrafo que canta mientras trabaja. Luego puedes mejorar ese mapa comprando la pluma en la tienda de <strong>Iselda</strong>.</p>
        <h5> Estilo Metroidvania:</h5>
        <ul>
          <li>Exploración no lineal.</li>
          <li>Habilidades como el doble salto o el dash desbloquean nuevos caminos .</li>
          <li>Tu progreso depende de observar, recordar y atreverte a volver sobre tus pasos .</li>
        </ul>
        <h5> Zonas destacadas de Hallownest:</h5>
        <ul>
          <li><strong>Greenpath:</strong> vegetación salvaje, agua ácida y enemigos que explotan .</li>
          <li><strong>Deepnest:</strong> un laberinto oscuro, con criaturas que se arrastran .</li>
          <li><strong>City of Tears:</strong> una ciudad antigua que llora eternamente .</li>
          <li><strong>Crystal Peak:</strong> cristales rosados, plataformas traicioneras y rayos láser .</li>
          <li><strong>Queen's Gardens:</strong> naturaleza salvaje y guardianes sigilosos .</li>
          <li><strong>Kingdom's Edge:</strong> borde del reino, lleno de cenizas y desafíos .</li>
        </ul>
        <h5> Tipos de mapas:</h5>
        <ul>
          <li><strong>Mapas regionales:</strong> se obtienen de Cornifer en cada área .</li>
          <li><strong>Mapa completo:</strong> se va armando explorando bancos y salas visitadas .</li>
          <li><strong>Mapa de sueños:</strong> revela zonas oníricas e interiores escondidos .</li>
        </ul>
        <h5> Al explorar puedes encontrar:</h5>
        <ul>
          <li>Fragmentos de máscara y recipiente de alma para mejorar tu resistencia.</li>
          <li>Amuletos con efectos únicos como doble curación o detección de enemigos .</li>
          <li>Jefes opcionales que dan acceso a finales secretos .</li>
          <li>NPCs que completan la historia y te ofrecen misiones escondidas .</li>
        </ul>
        <p><strong> Recomendación:</strong> compra marcadores en la tienda de Iselda para señalar en tu mapa lugares importantes: bancos, capullos de larvas, entradas bloqueadas o zonas aún sin explorar.</p>
        <p> <em>Explorar Hallownest es como armar un rompecabezas gigante:</em> cada rincón está conectado, y regresar a zonas antiguas con nuevas habilidades revela secretos escondidos. ¡Atrévete a perderte! </p>
        <div class="info-img text-center mt-3">
          <img src="Mapa.jpg" alt="Mapa de Hallownest" class="img-fluid rounded" />
        </div>
      </div>
      `;
      imagen = "";
      break;

    case 'personajes':
      titulo = "Personajes de Hollow Knight";
      contenido = `
      <p>El mundo de <strong>Hollow Knight</strong> está habitado por misteriosos personajes que enriquecen la historia sin necesidad de largos diálogos. Cada encuentro revela pistas sobre el pasado de Hallownest y su caída.</p>

      <div class="d-flex flex-column flex-md-row align-items-center gap-3 my-3">
        <div class="flex-grow-1">
          <h6> El Caballero (The Knight)</h6>
          <p>Es el protagonista silencioso del juego. Sin nombre ni voz, su historia se revela a medida que exploras. Porta un aguijón afilado (nail) y puede adquirir poderes mágicos y habilidades especiales. Su origen está ligado a los secretos más profundos del reino .</p>
        </div>
        <img src="ElCaballero.jpg" alt="El Caballero" class="img-fluid rounded" style="width:150px;">
      </div>

      <div class="d-flex flex-column flex-md-row align-items-center gap-3 my-3">
        <div class="flex-grow-1">
          <h6> Quirrel</h6>
          <p>Un viajero amable y curioso. A menudo lo encontrarás explorando ruinas o admirando paisajes. Aunque parece despreocupado, su historia está conectada con el pasado trágico de Hallownest y un antiguo maestro llamado Monomon la Sabia .</p>
        </div>
        <img src="Quirrel.jpg" alt="Quirrel" class="img-fluid rounded" style="width:150px;">
      </div>

      <div class="d-flex flex-column flex-md-row align-items-center gap-3 my-3">
        <div class="flex-grow-1">
          <h6> Cornifer</h6>
          <p>El cartógrafo alegre que silba mientras trabaja. Lo encontrarás en varias zonas vendiendo mapas que son esenciales para no perderte. Su esposa, Iselda, también tiene una tienda de mapas en Dirtmouth .</p>
        </div>
        <img src="Cornifer.png" alt="Cornifer" class="img-fluid rounded" style="width:150px;">
      </div>

      <div class="d-flex flex-column flex-md-row align-items-center gap-3 my-3">
        <div class="flex-grow-1">
          <h6> Bretta</h6>
          <p>Una pequeña escarabajo tímida que admira al Caballero. La encontrarás atrapada en Fungal Wastes. Si la rescatas, regresa a Dirtmouth con una historia graciosa y una actitud muy peculiar sobre su "héroe" .</p>
        </div>
        <img src="Bretta.jpg" alt="Bretta" class="img-fluid rounded" style="width:150px;">
      </div>

      <div class="d-flex flex-column flex-md-row align-items-center gap-3 my-3">
        <div class="flex-grow-1">
          <h6> Chamán del Caracol (Snail Shaman)</h6>
          <p>Un personaje excéntrico que otorga al Caballero su primer hechizo. Vive en una cueva oculta y tiene un conocimiento profundo de la magia de alma .</p>
        </div>
        <img src="Chaman.png" alt="Snail Shaman" class="img-fluid rounded" style="width:150px;">
      </div>

      <p class="mt-4"><em>Estos personajes no solo ayudan en tu aventura, también ofrecen momentos emocionales, misteriosos y hasta divertidos. Interactuar con ellos es clave para entender la historia y sentirte parte del mundo de Hallownest .</em></p>
      `;
      imagen = "";
      break;

    case 'jefes':
      titulo = "Jefes de Hollow Knight";
      contenido = `
      <div class="info-section mb-4">
  <h5>Falso Caballero</h5>
  <p><strong>Descripción:</strong> Uno de los primeros Jefes de Hollow Knight. Tiene el Emblema de la Ciudad, necesario para abrir la Ciudad de Lágrimas. Su forma Onírica es Campeón Fallido.</p>
  <p><strong>Ubicación:</strong> Cruces Olvidados, Hogar de Dioses</p>
  <img src="Falso_Caballero.png" alt="Falso Caballero" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Gran Sabio del Aguijón Sly</h5>
  <p><strong>Descripción:</strong> Introducido en el DLC Buscador de Dioses. Te espera en el Panteón del Sabio.</p>
  <p><strong>Ubicación:</strong> Hogar de Dioses</p>
  <img src="Gran_Sabio.png" alt="Sly" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Grimm</h5>
  <p><strong>Descripción:</strong> Jefe y NPC principal del DLC "La Compañía de Grimm".</p>
  <p><strong>Ubicación:</strong> Bocasucia, Hogar de Dioses</p>
  <img src="Grimm.png" alt="Grimm" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Hornet</h5>
  <p><strong>Descripción:</strong> Es un personaje que se encontrará seis veces, cinco de ellas en la historia del juego y la última en el jefe final.</p>
  <p><strong>Ubicación:</strong> Greenpath, City of Tears, Kingdom's Edge, Deepnest, Ancient Basin, Forgotten Crossroads</p>
  <img src="Hornet.png" alt="Hornet" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Señores Mantis</h5>
  <p><strong>Descripción:</strong> Los Señores Mantis son un jefe opcional en Hollow Knight. Derrotarlos garantiza un paso seguro por la Aldea Mantis. Las Hermanas de Batalla son su forma más fuerte.</p>
  <p><strong>Ubicación:</strong> Greenpath, Aldea Mantis</p>
  <img src="Señores_Mantis.png" alt="Señores Mantis" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Hollow Knight</h5>
  <p><strong>Descripción:</strong>El Hollow Knight es uno de los Jefes principales de Hollow Knight. Es el centro del viaje del Caballero y la historia de Hallownest. Vasija Pura es su forma no infectada.</p>
  <p><strong>Ubicación:</strong> Greenpath, Templo del Huevo Negro</p>
  <img src="Hollow_Knight.png" alt="Hollow Knight" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Destello</h5>
  <p><strong>Descripción:</strong>El Destello es el jefe final secreto de Hollow Knight. Absoluto Destello es su forma perfecta.</p>
  <p><strong>Ubicación:</strong> Greenpath, Templo del Huevo Negro</p>
  <img src="Destello.png" alt="Destello" class="img-fluid rounded d-block mx-auto img-size" />
</div>

<div class="info-section mb-4">
  <h5>Zote el Todopoderoso</h5>
  <p><strong>Descripción:</strong> Zote es un viajero de las afueras de Hallownest. Él vino al reino para cumplir una promesa; después se revela que fue una promesa de gloria para si mismo. Tiene cinco apariciones en la historia.</p>
  <p><strong>Ubicación:</strong> Greenpath, Sendero Verde, Bocasucia, Ciudad de lágrimas, Nido Profundo, Coliseo de los insensatos</p>
  <img src="Zote.png" alt="Zote el Todopoderoso" class="img-fluid rounded d-block mx-auto img-size" />
</div>

      `;
      imagen = "";
      break;

    default:
      titulo = "";
      contenido = "";
      imagen = "";
  }

  modalLabel.innerHTML = titulo;
  modalTexto.innerHTML = contenido;

  if(imagen) {
    modalImagen.src = imagen;
    modalImagen.style.display = "block";
  } else {
    modalImagen.style.display = "none";
  }

  const bsModal = new bootstrap.Modal(modal);
  bsModal.show();
}

function cerrarModal() {
  const modal = document.getElementById("modal");
  const bsModal = bootstrap.Modal.getInstance(modal);
  if(bsModal) bsModal.hide();
}
