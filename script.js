// Inserisci qui il tuo URL Google Apps Script
const sheetURL = "https://script.google.com/macros/s/AKfycbzVeMTYp2ks9bX4s5TezneHIRc145-9KooVVc9H_h5Qc6CK9f59D0z89rcSpNZR53AvYw/exec";

// Invio dati a Google Sheet
document.getElementById('resultForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('playerName').value.trim();
  const points = parseInt(document.getElementById('points').value);
  const date = document.getElementById('matchDate').value;
  const victory = parseInt(document.getElementById('victory').value);

  fetch(sheetURL, {
    method: "POST",
    body: JSON.stringify({ name, points, date, victory }),
    headers: {
      "Content-Type": "application/json"
    }
  })
  .then(res => res.json())
  .then(response => {
    alert("Risultato salvato!");
    loadLeaderboard(); 
    document.getElementById('resultForm').reset();
  })
  .catch(error => {
    console.error("Errore:", error);
    alert("Errore nel salvataggio!");
  });
});

// Carica classifica dal foglio
function loadLeaderboard() {
  fetch(sheetURL)
    .then(res => res.json())
    .then(results => {
      const scores = {};
      results.forEach(({ name, points, victory }) => {
        if (!scores[name]) scores[name] = { total: 0, games: 0, wins: 0 };
        scores[name].total += Number(points);
        scores[name].games += 1;
        if (Number(victory) === 1) scores[name].wins += 1;
      });

      const sorted = Object.entries(scores).sort((a, b) => b[1].total - a[1].total);

      const tbody = document.getElementById('leaderboard');
      tbody.innerHTML = '';
      sorted.forEach(([name, stats]) => {
        const row = `<tr>
          <td>${name}</td>
          <td>${stats.total}</td>
          <td>${stats.games}</td>
          <td>${stats.wins}</td>
        </tr>`;
        tbody.innerHTML += row;
      });
    })
    .catch(err => console.error("Errore nel caricamento:", err));
}

// Avvio
loadLeaderboard();
