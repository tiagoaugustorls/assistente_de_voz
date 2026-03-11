let mediaRecorder = null;
let audioChunks = [];
let recording = false;
let stream = null;

const button = document.getElementById("recordBtn");
const status = document.getElementById("status");
const transcription = document.getElementById("transcription");
const responseText = document.getElementById("responseText");
const player = document.getElementById("player");
const history = document.getElementById("history");
const recordingIndicator = document.getElementById("recordingIndicator");

const conversationHistory = [];

button.onclick = async () => {
  if (!recording) {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
        await sendAudio(audioBlob);

        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
          stream = null;
        }
      };

      mediaRecorder.start();
      recording = true;

      button.classList.add("recording");
      button.innerText = "⏹️ Parar gravação";

      status.innerText = "Gravando...";
      transcription.innerText = "";
      responseText.innerText = "";

      if (recordingIndicator) {
        recordingIndicator.classList.add("active");
      }

      player.removeAttribute("src");
      player.load();
    } catch (error) {
      status.innerText = "Erro ao acessar microfone: " + error.message;
      console.error("Erro ao iniciar gravação:", error);
    }
  } else {
    try {
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }

      recording = false;

      button.classList.remove("recording");
      button.innerText = "🎤 Iniciar gravação";

      status.innerText = "Processando áudio...";

      if (recordingIndicator) {
        recordingIndicator.classList.remove("active");
      }
    } catch (error) {
      status.innerText = "Erro ao parar gravação: " + error.message;
      console.error("Erro ao parar gravação:", error);
    }
  }
};

async function sendAudio(audioBlob) {
  const formData = new FormData();
  formData.append("audio", audioBlob, "audio.webm");

  try {
    const response = await fetch("/process", {
      method: "POST",
      body: formData
    });

    const rawText = await response.text();

    let data;
    try {
      data = JSON.parse(rawText);
    } catch (jsonError) {
      console.error("Resposta bruta do servidor:", rawText);
      throw new Error(
        "O servidor retornou uma resposta inválida. Verifique o terminal do Flask."
      );
    }

    if (!response.ok) {
      throw new Error(data.error || "Erro ao processar áudio.");
    }

    transcription.innerText = data.transcription || "";
    responseText.innerText = data.answer || "";

    if (data.audio_url) {
      player.src = data.audio_url + "?t=" + Date.now();
      player.load();

      try {
        await player.play();
      } catch (playError) {
        console.warn("Não foi possível reproduzir automaticamente o áudio:", playError);
      }
    }

    addToHistory(data.transcription || "", data.answer || "");

    status.innerText = "Resposta pronta.";
  } catch (error) {
    status.innerText = "Erro: " + error.message;
    console.error("Erro no envio/processamento do áudio:", error);
  }
}

function addToHistory(userText, assistantText) {
  conversationHistory.unshift({
    user: userText,
    assistant: assistantText
  });

  renderHistory();
}

function renderHistory() {
  if (!history) return;

  history.innerHTML = "";

  if (conversationHistory.length === 0) {
    history.innerHTML = '<p class="empty-history">Nenhuma conversa ainda.</p>';
    return;
  }

  conversationHistory.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "history-item";

    div.innerHTML = `
      <strong>Pergunta ${conversationHistory.length - index}</strong>
      <p><b>Você:</b> ${escapeHtml(item.user)}</p>
      <p><b>Assistente:</b> ${escapeHtml(item.assistant)}</p>
    `;

    history.appendChild(div);
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.innerText = text;
  return div.innerHTML;
}