function myFunction(x) {
  x.classList.toggle("change");
  const navMenu = document.getElementById("nav-menu");
  if (navMenu) {
    navMenu.classList.toggle("open");
  }
}

function toggleReturnDate(flightType) {
  const returnGroup = document.getElementById("return-date-group");
  const returnInput = document.getElementById("return-date");
  if (!returnGroup || !returnInput) return;

  if (flightType === "one-way") {
    returnGroup.style.opacity = "0.45";
    returnInput.disabled = true;
    returnInput.value = "";
  } else {
    returnGroup.style.opacity = "1";
    returnInput.disabled = false;
  }
}

function handleSearch(event) {
  event.preventDefault();
  const from = document.getElementById("departure").value;
  const to = document.getElementById("destination").value;
  if (from && to && from === to) {
    alert("Departure and destination cannot be the same.");
    return;
  }
  alert(`Searching flights from ${from} to ${to}...`);
}
