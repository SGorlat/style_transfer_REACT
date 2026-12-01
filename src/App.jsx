import { useState, useRef } from "react";
import "./App.css";
import * as mi from "@magenta/image";

function App() {
  const imgStyle = [
    { title: "Anime", file: "anime.webp" },
    { title: "Barroco", file: "baroque.webp" },
    { title: "Sketch", file: "charcoal-sketch.webp" },
    { title: "Ilustración", file: "illustration.webp" },
    { title: "Line-Art", file: "line-art.webp" },
    { title: "Óleo", file: "oil-painting.webp" },
    { title: "Pop-Art", file: "pop-art.webp" },
  ];

  const [imageOriginal, setImageOriginal] = useState(null);
  const [style, setStyle] = useState(null);
  const [converted, setConverted] = useState(false);

  const imgRef = useRef(null); // ref a la imagen del user
  const canvasRef = useRef(null);

  const handleClick = async () => {
    const model = new mi.ArbitraryStyleTransferNetwork();

    await model.initialize();

    const result = await model.stylize(imgRef.current, style);
    canvasRef.current.width = result.width;
    canvasRef.current.height = result.height;
    canvasRef.current.getContext("2d").putImageData(result, 0, 0);
    setConverted(true);
  };

  const handleDownload = () => {
    const url = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "imagen-estilizada.png";
    link.click();
  };

  return (
    <>
      <section className="content">
        <h1>TRANSFORMA EL ESTILO DE TU IMAGEN</h1>
        <div className="insert">
          <label htmlFor="image-user" style={{ marginRight: "20px" }}>
            Insertar imagen:
          </label>
          <input
            type="file"
            name="image-user"
            id="image-user"
            onChange={(e) => {
              setImageOriginal(e.target.files[0]);
            }}
          />
        </div>
        {imageOriginal && (
          <img
            ref={imgRef}
            src={URL.createObjectURL(imageOriginal)}
            className="img-uploaded"
          />
        )}
        <div className="img-style">
          {imgStyle.map((img) => (
            <div key={img}>
              <img
                src={`/stylesImage/${img.file}`}
                onClick={(e) => {
                  setStyle(e.target);
                }}
                style={{
                  border:
                    style && style.src.includes(img.file)
                      ? "3px solid #4A90D9"
                      : "3px solid transparent",
                }}
              />
              <p style={{ textAlign: "center" }}>{img.title}</p>
            </div>
          ))}
        </div>
        <button type="button" onClick={handleClick}>
          Convertir
        </button>
      </section>
      <canvas id="stylized" ref={canvasRef}></canvas>
      {converted && (
        <button type="button" onClick={handleDownload}>
          Descargar
        </button>
      )}
    </>
  );
}

export default App;
