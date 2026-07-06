
const workspaces = [

  {
    title: "Luxury Cabin",
    image: "images/cabin2.jpeg",
    price: "Rs. 500/hour"
  },

  {
    title: "Premium Cabin",
    image: "images/Cabins1.jpeg",
    price: "Rs. 700/hour"
  },

  {
    title: "Modern Hall",
    image: "images/Hall1.jpeg",
    price: "Rs. 1500/hour"
  },

  {
    title: "Conference Hall",
    image: "images/hall2.jpeg",
    price: "Rs. 1800/hour"
  },

  {
    title: "Executive Hall",
    image: "images/hall3.jpeg",
    price: "Rs. 2200/hour"
  },

  {
    title: "Workspace Floor",
    image: "images/Floor1.jpeg",
    price: "Rs. 3000/hour"
  },

  {
    title: "Shared Floor",
    image: "images/Floor2.jpeg",
    price: "Rs. 3500/hour"
  },

  {
    title: "Premium Room",
    image: "images/room1.jpeg",
    price: "Rs. 900/hour"
  },

  {
    title: "Business Room",
    image: "images/room2.jpeg",
    price: "Rs. 1100/hour"
  },

  {
    title: "Meeting Room",
    image: "images/room3.jpeg",
    price: "Rs. 1300/hour"
  }

];


function toggleWorkspaces() {

  const container = document.querySelector(".workspace-list");

  container.innerHTML = "";

  workspaces.forEach(workspace => {

    container.innerHTML += `

      <div class="workspace-card">

        <img src="${workspace.image}" alt="${workspace.title}">

        <h3>${workspace.title}</h3>

        <p>${workspace.price}</p>

        <button onclick="bookNow('${workspace.title}')">
          Book Now
        </button>

      </div>

    `;
  });

}

function toggleWorkspaces(){

    const section =
        document.getElementById("workspaceSection");

    section.classList.remove("hidden");

    section.classList.add("show");

    section.scrollIntoView({
        behavior:"smooth"
    });
}


function bookNow(title) {

  alert(title + " selected!");

  window.location.href = "booking-form.html";
}
