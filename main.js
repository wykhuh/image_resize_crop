function createDemo(title, html) {
  let mainEl = document.querySelector("main");

  let headingEl = document.createElement("h2");
  headingEl.innerText = title;
  mainEl.appendChild(headingEl);

  let preEl = document.createElement("pre");
  preEl.innerText = html;
  mainEl.appendChild(preEl);

  let divEl = document.createElement("div");
  divEl.innerHTML = html;
  mainEl.appendChild(divEl);
}

createDemo("original image", `<img src="medium.jpg" />`);

createDemo("resize width", `<img src="medium.jpg" style="width:200px"/>`);
createDemo("resize height", `<img src="medium.jpg" style="height:200px"/>`);

createDemo(
  "resize width and height, rectangle",
  `<img src="medium.jpg" style="width:200px;height:100px;object-fit:cover; "/>`,
);

createDemo(
  "resize width and height, square",
  `<img src="medium.jpg" style="width:200px;height:200px;object-fit:cover; "/>`,
);

createDemo(
  "resize width and height, rounded corners",
  `<img src="medium.jpg" style="width:200px;height:200px;object-fit:cover; border-radius:10px"/>`,
);

createDemo(
  "resize width and height, circle",
  `<img src="medium.jpg" style="width:200px;height:200px;object-fit:cover;border-radius:50% "/>`,
);

createDemo(
  "resize width and height, circle, adjust crop area",
  `<img src="medium.jpg" style="width:200px;height:200px;object-fit:cover;object-position:-60px;border-radius:50%;"/>`,
);

createDemo(
  "resize width and height, circle, green border",
  `<img src="medium.jpg" style="width:200px;height:200px;object-fit:cover;object-position:-60px;border-radius:50%;border:5px solid green "/>`,
);
