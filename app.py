import os
import uuid
import shutil
import tempfile
from pathlib import Path

from flask import Flask, jsonify, render_template, request, send_file
from dotenv import load_dotenv
from gtts import gTTS
import whisper
import ollama


load_dotenv()

LANGUAGE = os.getenv("VOICE_LANGUAGE", "pt")
WHISPER_MODEL = os.getenv("WHISPER_MODEL", "small")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3.2:3b")

app = Flask(__name__)

whisper_model = whisper.load_model(WHISPER_MODEL)

TMP_DIR = Path(tempfile.gettempdir()) / "voice_assistant"
TMP_DIR.mkdir(parents=True, exist_ok=True)


def transcrever_audio(audio_path: Path) -> str:
    if shutil.which("ffmpeg") is None:
        raise RuntimeError(
            "FFmpeg não encontrado. Instale o FFmpeg e adicione a pasta bin ao PATH do Windows."
        )

    result = whisper_model.transcribe(str(audio_path), fp16=False, language=LANGUAGE)
    return result["text"].strip()


def gerar_resposta(pergunta: str) -> str:
    resposta = ollama.chat(
        model=OLLAMA_MODEL,
        messages=[
            {
                "role": "system",
                "content": (
                    "Você é um assistente de voz útil, claro, objetivo e amigável. "
                    "Responda sempre em português do Brasil."
                ),
            },
            {"role": "user", "content": pergunta},
        ],
    )

    return resposta["message"]["content"].strip()


def gerar_audio(texto: str) -> str:
    filename = f"{uuid.uuid4().hex}.mp3"
    file_path = TMP_DIR / filename

    tts = gTTS(text=texto, lang=LANGUAGE, slow=False)
    tts.save(str(file_path))

    return filename


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/process", methods=["POST"])
def process():
    audio_path = None

    try:
        if "audio" not in request.files:
            return jsonify({"error": "Nenhum arquivo de áudio foi enviado."}), 400

        audio_file = request.files["audio"]

        if not audio_file.filename:
            return jsonify({"error": "Arquivo de áudio inválido."}), 400

        filename = f"{uuid.uuid4().hex}.webm"
        audio_path = TMP_DIR / filename
        audio_file.save(audio_path)

        transcription = transcrever_audio(audio_path)

        if not transcription:
            return jsonify({"error": "Não foi possível transcrever o áudio."}), 400

        answer = gerar_resposta(transcription)
        audio_name = gerar_audio(answer)

        return jsonify(
            {
                "transcription": transcription,
                "answer": answer,
                "audio_url": f"/audio/{audio_name}",
            }
        )

    except Exception as e:
        print("ERRO NO /process:", e)
        return jsonify({"error": str(e)}), 500

    finally:
        if audio_path and audio_path.exists():
            audio_path.unlink(missing_ok=True)


@app.route("/audio/<filename>")
def serve_audio(filename):
    file_path = TMP_DIR / filename

    if not file_path.exists():
        return jsonify({"error": "Áudio não encontrado."}), 404

    return send_file(file_path, mimetype="audio/mpeg")


if __name__ == "__main__":
    app.run(debug=True)