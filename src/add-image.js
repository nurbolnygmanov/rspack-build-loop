import rspackImgUrl from "./assets/rspack.jpg";
import viteImgUrl from "./assets/vite.png";
import jsSvgUrl from "./assets/js.svg";

export default function addImage() {
  const img = document.createElement("img");
  img.src = rspackImgUrl;
  img.alt = "Rspack";
  img.width = 100;
  img.height = 100;
  document.body.appendChild(img);

  const viteImg = document.createElement("img");
  viteImg.src = viteImgUrl;
  viteImg.alt = "Vite";
  viteImg.width = 100;
  viteImg.height = 100;
  document.body.appendChild(viteImg);

  const jsSvg = document.createElement("img");
  jsSvg.src = jsSvgUrl;
  jsSvg.alt = "JS";
  jsSvg.width = 100;
  jsSvg.height = 100;
  document.body.appendChild(jsSvg);
}
