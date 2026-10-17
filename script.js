/* ===========================================================
   VTV - Panel (prueba técnica)
   El próximo turno y el vencimiento se calculan como
   la fecha de HOY + 6 meses, y cambian cada vez que se entra.
   =========================================================== */

const MESES_CORTO = ["ENE.","FEB.","MAR.","ABR.","MAY.","JUN.",
                     "JUL.","AGO.","SEP.","OCT.","NOV.","DIC."];
const MESES_LARGO = ["enero","febrero","marzo","abril","mayo","junio",
                     "julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS_SEMANA = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];

/* Suma meses a una fecha, ajustando si el día no existe (ej: 31 -> fin de mes) */
function sumarMeses(fecha, meses){
  const d = new Date(fecha.getTime());
  const diaOriginal = d.getDate();
  d.setMonth(d.getMonth() + meses);
  if (d.getDate() < diaOriginal) d.setDate(0); // corrige meses más cortos
  return d;
}

function dosDigitos(n){ return String(n).padStart(2, "0"); }

/* dd/mm/aaaa */
function formatoCorto(fecha){
  return dosDigitos(fecha.getDate()) + "/" +
         dosDigitos(fecha.getMonth() + 1) + "/" +
         fecha.getFullYear();
}

/* "sábado 24 de agosto, 2024" */
function formatoLargo(fecha){
  return DIAS_SEMANA[fecha.getDay()] + " " +
         fecha.getDate() + " de " +
         MESES_LARGO[fecha.getMonth()] + ", " +
         fecha.getFullYear();
}

/* Fecha larga en formato comprobante: "sábado 17 de abril, 2027" (misma que turno) */
let FECHA_TURNO_TEXTO = "";

function iniciar(){
  const hoy = new Date();
  const turno = sumarMeses(hoy, 6);   // hoy + 6 meses
  FECHA_TURNO_TEXTO = formatoLargo(turno);

  // --- Próximo turno ---
  const elMes = document.getElementById("turnoMes");
  const elDia = document.getElementById("turnoDia");
  const elFechaLarga = document.getElementById("turnoFechaLarga");
  const elHora = document.getElementById("turnoHora");

  if (elMes)        elMes.textContent = MESES_CORTO[turno.getMonth()];
  if (elDia)        elDia.textContent = turno.getDate();
  if (elFechaLarga) elFechaLarga.textContent = formatoLargo(turno);
  if (elHora)       elHora.textContent = "09:09 hs";   // hora fija

  // --- Vencimiento (mismo cálculo: hoy + 6 meses) ---
  const venc = formatoCorto(turno);
  const elVenc = document.getElementById("vencimiento");
  const elVehVenc = document.getElementById("vehVenc");
  if (elVenc)    elVenc.textContent = venc;
  if (elVehVenc) elVehVenc.textContent = venc;

  // --- Fecha dentro del comprobante (misma del turno) ---
  const elCompFecha = document.getElementById("compFecha");
  if (elCompFecha) elCompFecha.textContent = FECHA_TURNO_TEXTO;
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

document.addEventListener("DOMContentLoaded", function(){
  iniciar();
  // Si la URL trae #comprobante (por ejemplo al escanear el QR), abrir el comprobante.
  if (window.location.hash === "#comprobante"){
    mostrarVista("vista-comprobante");
  }
});
