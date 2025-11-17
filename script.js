const players = [
    { name: "Joel Embiid", team: "PHI", points: 33, rebounds: 10.8, assists: 5.7 },
    { name: "Jalen Brunson", team: "NYK", points: 32.4, rebounds: 3.3, assists: 7.5 },
    { name: "Shai Gilgeous-Alexander", team: "OKC", points: 30.2, rebounds: 7.2, assists: 6.4 },
    { name: "Tyrese Maxey", team: "PHI", points: 29.8, rebounds: 5.2, assists: 6.8 },
    { name: "Donovan Mitchell", team: "CLE", points: 29.6, rebounds: 5.4, assists: 4.7 }
];

const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const teamFilter = document.getElementById("teamFilter");
const darkBtn = document.getElementById("darkModeBtn");

// Populate table
function loadTable(data) {
    tableBody.innerHTML = "";
    data.forEach(player => {
        const row = `
            <tr>
                <td>${player.name}</td>
                <td>${player.team}</td>
                <td>${player.points}</td>
                <td>${player.rebounds}</td>
                <td>${player.assists}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Filter + Search
function filterPlayers() {
    const text = searchInput.value.toLowerCase();
    const team = teamFilter.value;

    let filtered = players.filter(player =>
        player.name.toLowerCase().includes(text)
    );

    if (team !== "All") {
        filtered = filtered.filter(p => p.team === team);
    }

    loadTable(filtered);
}

// Event Listeners
searchInput.addEventListener("input", filterPlayers);
teamFilter.addEventListener("change", filterPlayers);

// Dark Mode
darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Initial load
loadTable(players);
