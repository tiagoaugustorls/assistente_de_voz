# 🎤 Assistente de Voz Local com Whisper + Ollama

![Python](https://img.shields.io/badge/Python-3.10+-blue)
![Flask](https://img.shields.io/badge/Framework-Flask-black)
![Whisper](https://img.shields.io/badge/Speech--to--Text-Whisper-green)
![Ollama](https://img.shields.io/badge/LLM-Ollama-orange)
![Open Source](https://badges.frapsoft.com/os/v1/open-source.svg?v=103)

Projeto desenvolvido como **desafio prático da plataforma DIO (Digital Innovation One)**, com o objetivo de criar um **assistente de voz funcional utilizando IA local**.

O sistema permite conversar com uma inteligência artificial usando **voz**, realizando:

- captura de áudio pelo navegador
- transcrição com Whisper
- geração de resposta com LLM local (Ollama / Llama)
- reprodução da resposta em áudio

Tudo rodando **localmente e gratuitamente**.

---

# 🚀 Demonstração do funcionamento

Fluxo da aplicação:


🎤 Voz do usuário
↓
Whisper (Speech-to-Text)
↓
Ollama / Llama (LLM local)
↓
gTTS (Text-to-Speech)
↓
🔊 Resposta em áudio


O usuário fala → o sistema entende → a IA responde → a resposta é falada.

---

# 🧠 Tecnologias utilizadas

| Tecnologia | Função |
|------------|--------|
Python | Linguagem principal do projeto |
Flask | Backend da aplicação |
Whisper | Transcrição de voz para texto |
Ollama | Execução de modelos LLM localmente |
Llama | Modelo de linguagem utilizado |
gTTS | Conversão de texto para fala |
JavaScript | Captura de áudio no navegador |
HTML / CSS | Interface web |

---

# 📁 Estrutura do projeto


voice-assistant/
│
├── app.py
├── requirements.txt
├── README.md
│
├── templates/
│ └── index.html
│
└── static/
├── css/
│ └── style.css
│
└── js/
└── app.js


---

# ⚙️ Requisitos

Antes de executar o projeto, instale:

## Python

Python **3.10 ou superior**

Verifique:

```bash
python --version
FFmpeg

Necessário para que o Whisper processe arquivos de áudio.

Verifique se está instalado:

ffmpeg -version
Ollama

Baixe o Ollama:

https://ollama.com/download

Após instalar, baixe um modelo:

ollama pull llama3.2:3b

ou modelo mais leve:

ollama pull llama3.2:1b
🧠 Instalação

Clone o repositório:

git clone https://github.com/seu-usuario/voice-assistant.git

Entre na pasta:

cd voice-assistant

Crie o ambiente virtual:

python -m venv venv

Ative o ambiente:

Windows
venv\Scripts\activate
Linux / Mac
source venv/bin/activate

Instale as dependências:

pip install -r requirements.txt
▶️ Executar o projeto

Inicie a aplicação:

python app.py

Abra no navegador:

http://localhost:5000
🎙️ Como utilizar

1️⃣ Clique em Iniciar gravação

2️⃣ Faça uma pergunta usando sua voz

3️⃣ Clique novamente para parar

O assistente irá:

transcrever sua fala

gerar uma resposta com IA

responder usando áudio

🔒 Privacidade

Este projeto foi desenvolvido para funcionar localmente.

Isso significa que:

nenhum áudio é enviado para serviços externos

nenhuma API paga é utilizada

todos os modelos rodam no próprio computador

🚧 Melhorias futuras

memória de conversa com contexto

animação de ondas sonoras

wake word ("Jarvis")

resposta em streaming

interface estilo ChatGPT Voice

deploy em servidor

📚 Sobre o desafio

Este projeto foi desenvolvido como parte de um desafio da DIO (Digital Innovation One), com foco em aplicar conceitos de:

Inteligência Artificial

Processamento de voz

Aplicações web com Python

Integração entre múltiplas tecnologias

📜 Licença

Este projeto está sob a licença MIT.

👨‍💻 Autor

Tiago

Projeto educacional desenvolvido para aprendizado e experimentação com IA e interfaces de voz.