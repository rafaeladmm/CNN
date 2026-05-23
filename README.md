# 🎀 Hello Kitty World’s AI Vision

Uma aplicação inteligente de classificação de imagens inspirada no universo Sanrio, utilizando uma Rede Neural Convolucional (**CNN**) desenvolvida em **PyTorch** com integração entre **React**, **Node.js** e **Python**.

O sistema permite enviar imagens de personagens para que a inteligência artificial realize previsões automáticas com porcentagens de confiança em tempo real.

---

# ✨ Preview

## Interface inspirada no universo Hello Kitty

- 🎀 Tons pastéis
- 💖 Layout moderno
- 🧠 Classificação inteligente
- 📊 Top previsões
- 🖼️ Preview responsivo de imagens
- ⚡ Inferência rápida

---

# 🚀 Tecnologias Utilizadas

## Frontend

- React
- Vite
- CSS3

## Backend

- Node.js
- Express
- Multer
- CORS

## Inteligência Artificial

- Python
- PyTorch
- Torchvision
- Pillow

---

# 🧠 Como Funciona

O projeto utiliza uma arquitetura híbrida:

```text
Frontend (React)
        ↓
API Node.js (Express)
        ↓
Worker Python (PyTorch)
        ↓
Modelo CNN (.pth)
```

O servidor Node.js recebe a imagem enviada pelo usuário e encaminha para um processo Python em segundo plano que mantém o modelo carregado em memória.

Isso evita recarregar o modelo a cada requisição, tornando as inferências muito mais rápidas.

---

# 🎯 Funcionalidades

- Upload de imagens
- Preview automático da imagem
- Classificação utilizando CNN
- Exibição da classe prevista
- Porcentagem de confiança
- Top 3 previsões
- Interface responsiva
- Comunicação assíncrona Node ↔ Python
- Validação de arquivos enviados
- Exclusão automática de uploads temporários

---

# 🛠️ Arquitetura da CNN

A rede neural foi construída utilizando:

- Camadas convolucionais (`Conv2D`)
- Batch Normalization
- MaxPooling
- Dropout
- Camadas totalmente conectadas (`Linear`)

## Fluxo da rede

```text
Imagem
   ↓
Convolução
   ↓
ReLU
   ↓
Pooling
   ↓
Flatten
   ↓
Dense Layers
   ↓
Classificação Final
```

---

# 📂 Estrutura do Projeto

```text
CNN/
│
├── front/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── models_saved/
│   └── model.pth
│
├── .runtime/
│
├── server.js
├── package.json
└── README.md
```

---

# ▶️ Como Executar o Projeto

## 1️⃣ Clone o repositório

```bash
git clone https://github.com/rafaeladmm/CNN.git
```

---

## 2️⃣ Entre na pasta do projeto

```bash
cd CNN
```

---

# ⚙️ Backend

## 3️⃣ Instale as dependências Node.js

```bash
npm install
```

---

## 4️⃣ Instale as bibliotecas Python

```bash
pip install torch torchvision pillow
```

---

## 5️⃣ Execute o servidor

```bash
node server.js
```

Servidor disponível em:

```text
http://localhost:3000
```

---

# 💻 Frontend

Abra um novo terminal.

## 6️⃣ Entre na pasta front

```bash
cd front
```

---

## 7️⃣ Instale as dependências

```bash
npm install
```

---

## 8️⃣ Execute o frontend

```bash
npm run dev
```

Frontend disponível em:

```text
http://localhost:5173
```

---

# 📸 Exemplo de Uso

1. Faça upload de uma imagem
2. Clique em "Classificar"
3. Aguarde a inferência
4. Veja:
   - classe prevista
   - porcentagem de confiança
   - top previsões

---

# 🔒 Validações da API

A API possui:

- Limite máximo de 8MB por imagem
- Suporte apenas para:
  - JPG
  - PNG
  - WEBP
  - BMP
- Remoção automática dos arquivos enviados após inferência

---

# 📊 Resposta da API

Exemplo de retorno:

```json
{
  "ok": true,
  "predictedClass": "Hello Kitty",
  "confidence": 0.98,
  "topPredictions": [
    {
      "class": "Hello Kitty",
      "confidence": 0.98
    },
    {
      "class": "My Melody",
      "confidence": 0.01
    },
    {
      "class": "Kuromi",
      "confidence": 0.01
    }
  ]
}
```

---

# 🌸 Objetivo Acadêmico

Este projeto foi desenvolvido com fins educacionais para estudo de:

- Inteligência Artificial
- Redes Neurais Convolucionais
- Machine Learning
- Visão Computacional
- APIs REST
- Integração Frontend + Backend
- Processamento de imagens

