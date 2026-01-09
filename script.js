    // Sélection du prix total
    const totalSpan = document.querySelector(".total");

    // Fonction pour calculer le prix total
    function updateTotal() {
    let total = 0;

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const unitPrice = parseInt(
        card.querySelector(".unit-price").innerText
        );
        const quantity = parseInt(
        card.querySelector(".quantity").innerText
        );

        total += unitPrice * quantity;
    });

    totalSpan.innerText = total + " $";
    }

    // Bouton +
    document.querySelectorAll(".fa-plus-circle").forEach(btn => {
    btn.addEventListener("click", () => {
        const quantitySpan = btn.nextElementSibling;
        let quantity = parseInt(quantitySpan.innerText);

        quantity++;
        quantitySpan.innerText = quantity;

        updateTotal();
    });
    });

    // Bouton -
    document.querySelectorAll(".fa-minus-circle").forEach(btn => {
    btn.addEventListener("click", () => {
        const quantitySpan = btn.previousElementSibling;
        let quantity = parseInt(quantitySpan.innerText);

        if (quantity > 0) {
        quantity--;
        quantitySpan.innerText = quantity;
        updateTotal();
        }
    });
    });

    // Bouton supprimer
    document.querySelectorAll(".fa-trash-alt").forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".card-body");
        const quantitySpan = card.querySelector(".quantity");
        quantitySpan.innerText = "0";
        cardBody.parentElement.style.display = "none";
        updateTotal();
    });
    });

    // Bouton cœur
    document.querySelectorAll(".fa-heart").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.color = btn.style.color === "red" ? "black" : "red";
    });
    });
