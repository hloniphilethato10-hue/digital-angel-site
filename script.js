const NUMBER = "27694584138";
const wa = (text) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;

// Add a real client here only after they say yes.
// Change the name, type, colour and list to suit them, and remove "demo: true".
const demos = [
  { demo: true, name: "Glow Nail Studio", type: "Link-in-bio page", colour: "#ffc2d9",
    about: "Nails that do the talking.",
    items: [["Gel overlay", "R180"], ["Acrylic set", "R250"], ["Pedicure", "R150"], ["Find us", "Main Road"]] },
  { demo: true, name: "Crown Hair Installs", type: "WhatsApp booking page", colour: "#e3c9ff", booking: true,
    about: "Book your install in under a minute.",
    items: [["Frontal install", "R350"], ["Closure install", "R280"], ["Wig revamp", "R200"]] },
  { demo: true, name: "Mr Dube Tutoring", type: "Digital business card", colour: "#c9f0c4",
    about: "Maths and science, Grades 8 to 12.",
    items: [["Lessons", "Mon to Sat"], ["Format", "Online or in person"], ["Phone", "000 000 0000"]] },
  { demo: true, name: "Mama Joy’s Kota Corner", type: "Single-page website", colour: "#ffdc8a",
    about: "Fresh kotas made while you wait. Order ahead and skip the queue.",
    items: [["Classic kota", "R30"], ["Cheese and russian", "R45"], ["Full house", "R65"], ["Open", "10:00 to 19:00"]] }
];

const viewer = document.getElementById("viewer");
const screen = document.getElementById("screen");
const rows = (d) => d.items.map(([a, b]) => `<div class="row"><span>${a}</span><strong>${b}</strong></div>`).join("");

function openDemo(d) {
  const form = d.booking ? `
    <label>Your name <input id="bName" autocomplete="name"></label>
    <label>Service <select id="bService">${d.items.map(([a]) => `<option>${a}</option>`).join("")}</select></label>
    <label>Day <input id="bDay" type="date"></label>` : "";
  screen.style.setProperty("--c", d.colour);
  screen.innerHTML = `
    <div class="top"><h2>${d.name}</h2><p>${d.about}</p></div>
    <div class="body">${rows(d)}${form}
      <a class="btn" id="action" target="_blank" rel="noopener">${d.booking ? "Try the booking message" : "I want a page like this"}</a>
      <small>${d.demo ? "Demo only. The button messages Digital Angel, not a real shop." : "Built by Digital Angel."}</small>
    </div>`;

  const action = document.getElementById("action");
  const update = () => {
    let text = `Hi Digital Angel, I want a page like your ${d.name} ${d.type.toLowerCase()} demo.`;
    if (d.booking) {
      const value = (id) => document.getElementById(id).value;
      text = `Hi Digital Angel, I tried your booking demo. Name: ${value("bName") || "-"}. Service: ${value("bService")}. Day: ${value("bDay") || "-"}.`;
    }
    action.href = wa(text);
  };
  screen.oninput = update;
  update();
  viewer.showModal();
}

demos.forEach((d) => {
  const card = document.createElement("button");
  card.className = "demo";
  card.style.setProperty("--c", d.colour);
  card.innerHTML = `<h3>${d.name}</h3><span>${d.type}${d.demo ? " (demo)" : ""}</span>`;
  card.onclick = () => openDemo(d);
  document.getElementById("demos").append(card);
});

viewer.querySelector(".close").onclick = () => viewer.close();
document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(a.dataset.wa)));
document.getElementById("year").textContent = new Date().getFullYear();
