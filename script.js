/* ===========================================================
   VTV - Panel (prueba técnica)
   - Dos vehículos cargados.
   - Se SELECCIONA uno haciendo clic en su tarjeta.
   - El estado VTV, el próximo turno y el comprobante se
     actualizan con los datos del vehículo seleccionado.
   - El próximo turno / vencimiento = fecha de HOY + 6 meses
     (cambia cada vez que se entra).
   =========================================================== */

const MESES_CORTO = ["ENE.","FEB.","MAR.","ABR.","MAY.","JUN.",
                     "JUL.","AGO.","SEP.","OCT.","NOV.","DIC."];
const MESES_LARGO = ["enero","febrero","marzo","abril","mayo","junio",
                     "julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS_SEMANA = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];

/* ===================== DATOS DE LOS VEHÍCULOS ===================== */
const VEHICULOS = [
  {
    patente:  "JXJ944",
    marca:    "FIAT",
    modelo:   "PALIO FIRE 1.4",
    anio:     2011,
    titular:  "Lemos Leonardo",
    dni:      "31972870",
    turno:    "21758717",
    planta:   "BERNAL",
    partido:  "QUILMES",
    direccion:"DARDO ROCHA - 911",
    hora:     "09:09"
  },
  {
    patente:  "NAP244",
    marca:    "PEUGEOT",
    modelo:   "PARTNER CONFORT 1.6 HDI",
    anio:     2013,
    titular:  "Guille Hippe",
    dni:      "32849592",
    turno:    "21894302",
    planta:   "BERNAL",
    partido:  "QUILMES",
    direccion:"DARDO ROCHA - 911",
    hora:     "10:30"
  }
];

let seleccionado = 0;   // índice del vehículo elegido (por defecto el primero)

/* ===================== UTILIDADES DE FECHA ===================== */
function sumarMeses(fecha, meses){
  const d = new Date(fecha.getTime());
  const diaOriginal = d.getDate();
  d.setMonth(d.getMonth() + meses);
  if (d.getDate() < diaOriginal) d.setDate(0); // corrige meses más cortos
  return d;
}
function dosDigitos(n){ return String(n).padStart(2, "0"); }
function formatoCorto(fecha){
  return dosDigitos(fecha.getDate()) + "/" +
         dosDigitos(fecha.getMonth() + 1) + "/" + fecha.getFullYear();
}
function formatoLargo(fecha){
  return DIAS_SEMANA[fecha.getDay()] + " " + fecha.getDate() + " de " +
         MESES_LARGO[fecha.getMonth()] + ", " + fecha.getFullYear();
}

/* fecha del turno = hoy + 6 meses (se recalcula en cada carga) */
const FECHA_TURNO = sumarMeses(new Date(), 6);

/* ===================== RENDER DE LA LISTA DE VEHÍCULOS ===================== */
function renderVehiculos(){
  const cont = document.getElementById("listaVehiculos");
  if (!cont) return;

  cont.innerHTML = VEHICULOS.map((v, i) => `
    <div class="veh-card ${i === seleccionado ? 'veh-sel' : ''}" onclick="seleccionarVehiculo(${i})">
      <div class="veh-ava">🚙</div>
      <div class="veh-info">
        <strong>${v.patente}</strong>
        <span>${v.marca} ${v.modelo} | ${v.anio}</span>
        <span class="veh-titular">Titular: ${v.titular} — DNI ${v.dni}</span>
        <span class="veh-venc">Vencimiento: ${formatoCorto(FECHA_TURNO)}</span>
      </div>
      <span class="badge-verificado">✔ Verificado</span>
    </div>
  `).join("");
}

/* ===================== ACTUALIZAR PANEL CON EL SELECCIONADO ===================== */
function actualizarPanel(){
  const v = VEHICULOS[seleccionado];
  const vencTexto  = formatoCorto(FECHA_TURNO);
  const fechaLarga = formatoLargo(FECHA_TURNO);

  // Estado VTV
  set("estPatente", v.patente);
  set("vencimiento", vencTexto);

  // Próximo turno
  set("turnoMes", MESES_CORTO[FECHA_TURNO.getMonth()]);
  set("turnoDia", FECHA_TURNO.getDate());
  set("turnoFechaLarga", fechaLarga);
  set("turnoHora", v.hora + " hs");
  set("turnoPlanta", v.planta + " - " + v.partido);
  set("turnoPatente", v.patente);

  // Comprobante
  set("compTurno", v.turno);
  set("compDominio", v.patente);
  set("compMarca", v.marca);
  set("compModelo", v.modelo);
  set("compContacto", v.titular);
  set("compDni", v.dni);
  set("compFecha", fechaLarga);
  set("compHora", v.hora);
  set("compPlanta", v.planta);
  set("compPartido", v.partido);
  set("compDireccion", v.direccion);
}

function set(id, texto){
  const el = document.getElementById(id);
  if (el) el.textContent = texto;
}

/* ===================== SELECCIÓN ===================== */
function seleccionarVehiculo(indice){
  seleccionado = indice;
  renderVehiculos();   // vuelve a dibujar para resaltar el elegido
  actualizarPanel();   // actualiza estado / turno / comprobante
}

/* ===================== VISTAS (panel / comprobante) ===================== */
function mostrarVista(id){
  document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function verComprobante(){
  mostrarVista("vista-comprobante");
  if (history.replaceState) history.replaceState(null, "", "#comprobante");
}
function volverPanel(){
  mostrarVista("vista-panel");
  if (history.replaceState) history.replaceState(null, "", "#");
}

/* ===================== INICIO ===================== */
document.addEventListener("DOMContentLoaded", function(){
  renderVehiculos();
  actualizarPanel();
  if (window.location.hash === "#comprobante"){
    mostrarVista("vista-comprobante");
  }
});
