const copyButton = document.getElementById("copy-btn");
const promptTextarea = document.getElementById("prompt-text");

const setCopyState = (message, revertAfter = 1800) => {
  copyButton.textContent = message;
  copyButton.disabled = true;
  copyButton.classList.add("copied");
  setTimeout(() => {
    copyButton.textContent = "Copy";
    copyButton.disabled = false;
    copyButton.classList.remove("copied");
  }, revertAfter);
};

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptTextarea.value);
    setCopyState("Copied!");
  } catch (error) {
    console.error("Copy failed", error);
    setCopyState("Copy failed", 2400);
  }
});
