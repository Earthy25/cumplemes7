// ===================================
// 1. Lógica del Carrusel de Fotos
// ===================================

let slideIndex = 1;
showSlides(slideIndex);

// Controladores Anterior/Siguiente
function plusSlides(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("carousel-slide");
  // Si no hay slides, salimos
  if (slides.length === 0) return;
  
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  // Muestra el slide actual
  slides[slideIndex-1].style.display = "block";  
}

// ===================================
// 2. Efecto de Máquina de Escribir
// ===================================

const textElement = document.getElementById('typed-text');
// **PERSONALIZA ESTE MENSAJE**
const fullText = "Siete meses. 0111 meses en binario. Eres la conexión más estable y mi mejor descubrimiento. Gracias por estos 7 meses llenos de amor y felicidad. Te quiero con todo mi corazón Grace Anahi, mi futura Ingeniera en Telemática.";
const typingSpeed = 50; // Velocidad de tecleo en milisegundos (más bajo es más rápido)
let charIndex = 0;

function typeWriter() {
    if (charIndex < fullText.length) {
        // Agrega el siguiente caracter al elemento
        textElement.textContent += fullText.charAt(charIndex);
        charIndex++;
        // Llama a la función de nuevo después de un breve retraso
        setTimeout(typeWriter, typingSpeed);
    } else {
        // Oculta el cursor al finalizar
        const cursor = document.querySelector('.cursor');
        if (cursor) {
            cursor.style.display = 'none';
        }
    }
}

// ===================================
// 3. Animación de Scroll para la Línea de Tiempo
// ===================================

const timelineItems = document.querySelectorAll('.timeline-item');

function checkScroll() {
    timelineItems.forEach(item => {
        // Calcula la posición para hacer aparecer el elemento (un 80% de la pantalla)
        const itemTop = item.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (itemTop < screenHeight * 0.8) {
            item.classList.add('visible');
        }
    });
}

// ===================================
// 4. Inicialización
// ===================================

// Escuchadores de eventos para la animación de la línea de tiempo
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll); // Para items que están visibles al cargar

document.addEventListener('DOMContentLoaded', () => {
    // 4.1 Inicia el efecto de máquina de escribir cuando la página carga
    typeWriter(); 
    
    // 4.2 Inicializa el carrusel y verifica los items de scroll al cargar
    showSlides(slideIndex);
    checkScroll();
});