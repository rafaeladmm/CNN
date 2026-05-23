# Sanrio Characters Classifier API 🎀

Uma API de alta performance para classificação de imagens de personagens da Sanrio utilizando uma Rede Neural Convolucional (**CNN**) desenvolvida em **PyTorch** e integrada a um servidor de produção **Node.js (Express)**.

O projeto utiliza uma arquitetura híbrida de microsserviço em processo: o servidor Node.js gerencia as requisições HTTP e o upload de arquivos de forma assíncrona, enquanto mantém um processo secundário (**Worker Python**) em segundo plano via `child_process`. A comunicação entre Node.js e Python é feita via streams (`stdin`/`stdout`) usando JSON serializado, o que elimina o overhead de inicialização do PyTorch a cada requisição e garante inferências ultra-rápidas.

---

## 🚀 Funcionalidades

* **Inferência Persistente:** O modelo PyTorch é carregado apenas uma vez na inicialização, mantendo a API pronta para responder instantaneamente.
* **Gerenciamento Automático de Recursos:** As imagens enviadas são processadas, validadas e deletadas automaticamente após a inferência para poupar espaço em disco.
* **Suporte a Hardware Integrado:** Identifica e utiliza automaticamente **CUDA (GPU)** se disponível, mudando para **CPU** caso contrário.
* **Top-K Predictions:** Retorna a classe mais provável e um ranking das 3 principais previsões com suas respectivas porcentagens de confiança.
* **Validação de Uploads:** Proteção nativa por tamanho de arquivo (máx. 8MB) e filtros contra extensões inválidas (suporta apenas JPEG, PNG, WEBP e BMP).

---

## 🛠️ Arquitetura do Modelo (CNN)

A rede neural contida no projeto possui uma arquitetura clássica e eficiente para visão computacional, composta por:

1. **3 Camadas Convolucionais (`Conv2d`)** consecutivas com aumento gradual de canais (3 ➔ 32 ➔ 64 ➔ 128) para extração de características visuais.
2. **Camadas de Batch Normalization (`BatchNorm2d`)** após cada convolução para acelerar a convergência e estabilizar o treinamento.
3. **Camadas de Max-Pooling (`MaxPool2d`)** para redução de dimensionalidade espacial.
4. **Camadas Totalmente Conectadas (`Linear`)** com **Dropout (0.2)** intercalado para mitigar problemas de *overfitting* (sobreajuste), mapeando os recursos extraídos para as 10 classes de saída.

---

## Execução
Para iniciar o frontend, abra um segundo terminal:

cd front

npm install

npm run dev
## Feito com 💖 e fofura! Se esse projeto te ajudou, deixe uma ⭐ no GitHub!


