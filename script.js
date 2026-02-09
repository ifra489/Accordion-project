

document.querySelectorAll(".accordion-header").forEach((button) => {
  button.addEventListener("click", () => {
    const accordionItem = button.parentElement;
    const accordionContent = button.nextElementSibling;
    const body = accordionContent.querySelector(".accordion-body");
    const contentHeight = body.offsetHeight;

    // If already active → close
    if (accordionItem.classList.contains("active")) {
      accordionContent.style.maxHeight = "0px";
      accordionItem.classList.remove("active");
      accordionContent.classList.remove("active");
    }
    // If not active → open & close others
    else {
      document
        .querySelectorAll(".accordion-item.active")
        .forEach((activeItem) => {
          activeItem.classList.remove("active");
          const activeContent = activeItem.querySelector(".accordion-content");
          activeContent.style.maxHeight = "0px";
          activeContent.classList.remove("active");
        });

      accordionContent.style.maxHeight = contentHeight + "px";
      accordionItem.classList.add("active");
      accordionContent.classList.add("active");
    }
  });
});
