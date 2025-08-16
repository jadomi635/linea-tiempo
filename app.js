// Solo para efecto visual
document.addEventListener("DOMContentLoaded", () => {
  const dots = document.querySelectorAll(".dot");
  dots.forEach(dot => {
    dot.addEventListener("mouseenter", () => {
      dot.style.transform = "scale(1.2)";
      dot.style.transition = "0.3s";
    });
    dot.addEventListener("mouseleave", () => {
      dot.style.transform = "scale(1)";
    });
  });
});
