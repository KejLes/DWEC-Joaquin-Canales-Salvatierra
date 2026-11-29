const btnEmpezar = document.getElementById("btnEmpezar");

btnEmpezar.addEventListener("click", () => {
	sessionStorage.clear();

	// Cambiamos de pantalla con window.location.href (lo pide el enunciado)
	window.location.href = "sala1.html";
});
