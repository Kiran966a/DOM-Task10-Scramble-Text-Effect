let para = document.querySelector('p');
let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let original = para.innerText;
let interval = null;

para.addEventListener("mouseenter", () => {
  let iteration = 0;

  clearInterval(interval);

  interval = setInterval(() => {
    para.innerText = original
      .split("")
      .map((char, index) => {
        if (index < iteration) return original[index];
        return characters[Math.floor(Math.random() * characters.length)];
      })
      .join("");

    iteration++;

    if (iteration > original.length) clearInterval(interval);

  }, 60);
});
