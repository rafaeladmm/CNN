import { useState } from "react";
import { api } from "./api";
import "./index.css";

export default function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  }

  async function handleInference() {
    if (!image) return;

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("image", image);

      const response = await api.post("/infer", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(response.data);

    } catch (error) {
      alert(
        error?.response?.data?.error ||
        "Erro ao processar imagem"
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">

      <div className="left-panel">

        <div className="title-box">
          <span className="badge">IA • CNN</span>

          <h1>
          Hello Kitty
            <br /> AI Vision 🎀
          </h1>

          <p>
             Faça upload de uma imagem para a CNN identificar o personagem ✨
          </p>
        </div>

        <label className="upload-box">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
          />

          <div className="upload-content">
            <span>Selecionar imagem</span>
          </div>
        </label>

        <button
          className="analyze-button"
          onClick={handleInference}
          disabled={!image || loading}
        >
          {loading ? "Analisando..." : "Executar classificação"}
        </button>

      </div>

      <div className="right-panel">

        <div className="preview-card">

          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="preview-image"
            />
          ) : (
            <div className="empty-preview">
              <span>Nenhuma imagem selecionada</span>
            </div>
          )}

        </div>

        {result && (
          <div className="results-card">

            <div className="result-header">
              <h2>Resultado</h2>

              <div className="confidence-pill">
                {(result.confidence * 100).toFixed(2)}%
              </div>
            </div>

            <div className="main-class">
              {result.predictedClass}
            </div>

            <div className="prediction-list">

              {result.topPredictions.map((item, index) => (
                <div
                  key={index}
                  className="prediction-item"
                >
                  <div>
                    <span className="prediction-rank">
                      #{index + 1}
                    </span>

                    <p>{item.class}</p>
                  </div>

                  <strong>
                    {(item.confidence * 100).toFixed(2)}%
                  </strong>
                </div>
              ))}

            </div>

          </div>
        )}

      </div>

    </div>
  );
}