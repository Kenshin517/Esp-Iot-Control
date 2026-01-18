const broker = "wss://broker.hivemq.com:8884/mqtt";
const clientId = "sandy-web-" + Math.random().toString(16).substr(2, 8);

const client = mqtt.connect(broker, {
  clientId: clientId,
  clean: true,
  connectTimeout: 4000,
});

client.on("connect", () => {
  console.log("✅ MQTT Connected");
});

client.on("error", (err) => {
  console.error("❌ MQTT Error", err);
});

function setRelay(relay, state) {
  const topic = `sandy/room/relay/${relay}/manual`;

  client.publish(topic, state);
  console.log(`📤 Publish ${topic} -> ${state}`);

  const indicator = document.getElementById(`indicator-${relay}`);
  const statusText = document.getElementById(`status-${relay}`);

  if (state === "ON") {
    indicator.classList.remove("off");
    indicator.classList.add("on");
    statusText.textContent = "Status: ON";
  } else {
    indicator.classList.remove("on");
    indicator.classList.add("off");
    statusText.textContent = "Status: OFF";
  }
}

function saveTimer(relay) {
  const onTime = document.getElementById(`on-${relay}`).value;
  const offTime = document.getElementById(`off-${relay}`).value;

  if (!onTime || !offTime) {
    alert("Waktu ON dan OFF harus diisi!");
    return;
  }

  const topic = `sandy/room/relay/${relay}/timer`;
  const payload = JSON.stringify({
    on: onTime,
    off: offTime,
  });

  client.publish(topic, payload);
  console.log(`⏱ Publish ${topic} -> ${payload}`);

  alert(`Timer Relay ${relay} disimpan`);
}
