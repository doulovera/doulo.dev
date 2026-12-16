// Copy the custom block prompt.
for (const button of document.querySelectorAll("[data-copy]")) {
  const label = button.textContent;
  let timer;
  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    button.textContent = "Copied ✓";
    clearTimeout(timer);
    timer = setTimeout(() => (button.textContent = label), 2000);
  });
}

const video = document.querySelector(".hero-video");
if (video) {
  // <source media> already picks the portrait video on phones; match its poster.
  if (video.dataset.mobilePoster && matchMedia("(max-width: 660px)").matches) {
    video.poster = video.dataset.mobilePoster;
  }
  // The walkthrough autoplays muted; respect people who prefer less motion.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.pause();
  }
}
