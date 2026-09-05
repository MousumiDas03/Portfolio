document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};


let i = 0, text = "Software Developer";
let x = setInterval(() => {
  typing.innerHTML += text[i] == " " ? "&nbsp;&nbsp;" : text[i];
  i++;
  if (i == text.length) clearInterval(x);
}, 200);

menu.onclick = () => {
    document.querySelector(".navber").classList.toggle("show");
};