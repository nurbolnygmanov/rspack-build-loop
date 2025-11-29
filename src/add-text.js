import textFile from "./assets/text-file.txt";
import "./add-text.css";

export default function addText() {
  const text = document.createElement("p");
  text.textContent = textFile;
  text.classList.add("text");
  document.body.appendChild(text);
}
