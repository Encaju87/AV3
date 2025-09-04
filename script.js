const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
	const texto = card.querySelector(".text");
	const imagem = card.querySelector(".imagem");

	card.addEventListener("mouseover", () => {
		imagem.classList.remove("hidden");
		imagem.classList.add("bum");
		texto.classList.remove("hidden");
	});

	card.addEventListener("mouseout", () => {
		imagem.classList.remove("bum");
		imagem.classList.add("hidden");
		texto.classList.add("hidden");
	});
});