import "./hello-world.scss";

function helloWorld() {
  console.log("Hello World");
  const h1 = document.createElement("h1");
  h1.textContent = "Hello World";
  h1.classList.add("green-text");
  document.body.appendChild(h1);
}

export default helloWorld;
