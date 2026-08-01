const whatsappNumber = "51983540320";

document.querySelectorAll("[data-plan]").forEach((link) => {
  const plan = link.dataset.plan;
  const message = `Hola, me interesa el plan ${plan} de clases particulares para medicina. ¿Podrías brindarme más información, por favor?`;
  link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
