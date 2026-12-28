
const http = require("http");

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Chrono - Digital Clock</title>
<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg,#080d1c,#172b50);
  color: white;
  font-family: Arial, sans-serif;
}
.clock {
  width: min(90%, 600px);
  text-align: center;
  padding: 45px 20px;
  border: 1px solid #ffffff25;
  border-radius: 25px;
  background: #ffffff0d;
  box-shadow: 0 20px 60px #0006;
}
h1 { font-size: 38px; }
#time {
  font-size: clamp(42px,10vw,75px);
  font-weight: bold;
  letter-spacing: 3px;
}
#date {
  margin: 20px;
  color: #a9bce4;
  font-size: 18px;
}
button {
  padding: 12px 20px;
  margin: 7px;
  border: 0;
  border-radius: 20px;
  background: #7c9cff;
  color: #071329;
  font-weight: bold;
  cursor: pointer;
}
button:hover { background: #a9bcff; }
</style>
</head>
<body>

<div class="clock">
  <h1>CHRONO</h1>
  <div id="time">00:00:00</div>
  <div id="date">Loading...</div>
  <button onclick="toggleFormat()">12 / 24 Hour</button>
  <button onclick="toggleSeconds()">Show / Hide Seconds</button>
</div>

<script>
let format24 = true;
let secondsVisible = true;

function updateClock() {
  const now = new Date();

  const options = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !format24
  };

  if (secondsVisible) options.second = "2-digit";

  document.getElementById("time").textContent =
    now.toLocaleTimeString([], options);

  document.getElementById("date").textContent =
    now.toLocaleDateString([], {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
}

function toggleFormat() {
  format24 = !format24;
  updateClock();
}

function toggleSeconds() {
  secondsVisible = !secondsVisible;
  updateClock();
}

updateClock();
setInterval(updateClock, 250);
</script>

</body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });
  res.end(html);
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Clock website: http://localhost:${PORT}`);
});
