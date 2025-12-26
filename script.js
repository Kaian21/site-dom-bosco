//  Rolagem suave ao clicar no menu
const linksMenu = document.querySelectorAll(".navbar a");

linksMenu.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const id = this.getAttribute("href");
    const section = document.querySelector(id);

    section.scrollIntoView({
      behavior: "smooth"
    });
  });
});

//  Ano automático no rodapé
const footer = document.querySelector(".footer p");
const anoAtual = new Date().getFullYear();

footer.innerHTML = `&copy; ${anoAtual} Santuário Dom Bosco - Lorena/SP. Todos os direitos reservados.`;

//  Destaca item do menu ao rolar a página
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const scroll = window.scrollY;

  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scroll >= top && scroll < top + height) {
      document.querySelectorAll(".navbar a").forEach(a => {
        a.classList.remove("active");
      });

      const ativo = document.querySelector(`.navbar a[href="#${id}"]`);
      if (ativo) ativo.classList.add("active");
    }
  });
});

//  Menu responsivo
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("clicar", () => {
    navbar.classList.toggle("ativo");
    menuToggle.classList.toggle("ativo");
});

// Fecha o menu ao clicar em um link (em dispositivos móveis)
linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.classList.remove("active");
    });
});

//  Animação ao rolar a página
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight - 100) {
            section.classList.add("animate");
        }
    });
});

//  Carrossel de imagens (simples)
let slideIndex = 0;
const slides = document.querySelectorAll(".carousel .slide");
function newFunction() {
    return "Seja bem-vindo ao Santuário Dom Bosco";
}

function showSlides() {
    slides.forEach(slide => slide.style.display = "none");
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 5000); // Muda a imagem a cada 5 segundos
}
showSlides();

//  Mensagem de boas-vindas ao carregar a página
window.addEventListener("load", function () {
    alert(newFunction());
});

//  Logo do Santuário aparecendo no "Clique aqui"
const logo = document.querySelector("https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap");
logo.addEventListener("click", function () {
    alert("Você clicou no logo do Santuário Dom Bosco!");
});

//  Alterar cor do texto do horário de missas
const scheduleItems = document.querySelectorAll(".schedule-list li em");
scheduleItems.forEach(item => {
    item.style.color = "#f5f3ef";
});

//  Alterar texto do rodapé ao passar o mouse
const footerText = document.querySelector(".footer p");
footerText.addEventListener("mouseover", function () {
    this.textContent = "Obrigado por visitar o Santuário Dom Bosco!";
});
footerText.addEventListener("mouseout", function () {
    this.textContent = `&copy; ${anoAtual} Santuário Dom Bosco - Lorena/SP. Todos os direitos reservados.`;
});

//  Animação do horários de missa ao clicar no botão "Horários de Missa" 
const scheduleSection = document.getElementById("missas");
window.addEventListener("scroll", () => {
    const sectionTop = scheduleSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (sectionTop < windowHeight - 100) {
        scheduleSection.classList.add("animate-schedule");
    }
});

//  Centraliza os horarios de missa
const scheduleList = document.querySelector(".schedule-list");
scheduleList.style.textAlign = "center";
scheduleList.style.fontSize = "18px";
scheduleList.style.color = "#ffffff";
scheduleList.style.fontWeight = "500";
scheduleList.style.lineHeight = "1.6";
scheduleList.style.marginTop = "20px";
scheduleList.style.marginBottom = "20px";
scheduleList.style.padding = "10px";
scheduleList.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
scheduleList.style.borderRadius = "10px";
scheduleList.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
scheduleList

// Fim do JavaScript