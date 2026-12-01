const translations = {
	en : {
		// Home page
		"article-title": "Welcome to my page!",
		"anothers": "Others socials",
		"about-title": "About me",
		"about-text": "I'm a developer and content creator, which likes to create open-source projects, I'm currently learning JavaScript and mastering luau and python. I also like to test and play games, and I'm currently working on an API for Roblox and a few other projects, you can check them out on my GitHub or my projects section!.",
		"projects-title": "Projects",
		"projects-text": "You can check out my projects on my GitHub or my projects section!.",
		"contact-link": "Contact Me",
		"Pages": "Pages",
		// GDscriptHTML
		"about-titleGD": "About GDscriptAPI",
		"about-textGD": "GDscriptAPI is a library for Roblox that allows you to use some GDscript functions in Roblox, it is currently in development and is not yet complete, but you can check out the GitHub repository to see the progress and contribute if you want to.",
		"releases-titleGD": "Releases",
		"releases-link": "Check out the latest releases on GitHub",
		"releases-link2": "Check out the latest release v0.2.5",
		"releases-link3": "Check out the release v0.2.0",
		"releases-link4": "Check out the first release v0.1.0",
		"back-link": "Back to the main page"
	},
	es : {
		// Home page
		"article-title": "Bienvenido a mi página!",
		"anothers": "Otras redes sociales",
		"about-title": "Sobre mí",
		"about-text": "Soy un desarrollador y creador de contenido, que le gusta crear proyectos de código abierto, actualmente estoy aprendiendo JavaScript y dominando luau y python. También me gusta probar y jugar juegos, y actualmente estoy trabajando en una API para Roblox y algunos otros proyectos, puedes revisarlos en mi GitHub o en mi sección de proyectos!.",
		"projects-title": "Proyectos",
		"projects-text": "Puedes revisar mis proyectos en mi GitHub o en mi sección de proyectos!.",
		"contact-link": "Contáctame",
		"Pages": "Páginas",
		// GDscriptHTML
		"about-titleGD": "Sobre GDscriptAPI",
		"about-textGD": "GDscriptAPI es una biblioteca para Roblox que te permite usar algunas funciones de GDscript en Roblox, actualmente está en desarrollo y aún no está completa, pero puedes revisar el repositorio de GitHub para ver el progreso y contribuir si quieres.",
		"releases-titleGD": "Lanzamientos",
		"releases-link": "Revisa los últimos lanzamientos en GitHub",
		"releases-link2": "Revisa el último lanzamiento v0.2.5",
		"releases-link3": "Revisa el lanzamiento v0.2.0",
		"releases-link4": "Revisa el primer lanzamiento v0.1.0",
		"back-link": "Volver a la página principal"
	}
}

var ENGbutton = document.getElementById("ENG");
var ESPbutton = document.getElementById("ESP");

function getTranslation(lang, key) {
	return translations[lang][key];
}

const traducibles = document.querySelectorAll("[data-i18n]");

function updateTranslations(lang) {
	traducibles.forEach((element) => {
		const key = element.getAttribute("data-i18n");
		if (key in translations[lang]) {
			element.textContent = getTranslation(lang, key);
		} else {
			console.log(`Translation for key "${key}" not found in language "${lang}".`);
		}
		
	});
}

ENGbutton.addEventListener("click", () => updateTranslations("en"));
ESPbutton.addEventListener("click", () => updateTranslations("es"));

updateTranslations("en");
