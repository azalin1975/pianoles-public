const screenshotDialog = document.getElementById("feature-screenshot-dialog");
const screenshotImage = screenshotDialog.querySelector("img");
const screenshotCaption = document.getElementById("feature-screenshot-caption");

for (const trigger of document.querySelectorAll(".feature-screenshot-trigger")) {
  trigger.addEventListener("click", /** Display the selected screenshot with its localized caption. */ () => {
    screenshotImage.src = trigger.querySelector("img").src;
    screenshotCaption.textContent = trigger.querySelector("span").textContent;
    screenshotDialog.showModal();
  });
}

screenshotDialog.addEventListener("click", /** Dismiss the viewer when the backdrop is clicked. */ event => {
  if (event.target !== screenshotDialog) return;
  const panel = screenshotDialog.getBoundingClientRect();
  if (event.clientX < panel.left || event.clientX > panel.right
      || event.clientY < panel.top || event.clientY > panel.bottom) screenshotDialog.close();
});
