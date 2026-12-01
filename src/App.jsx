import { useState, useRef } from "react";
import "./App.css";
import * as mi from "@magenta/image";

function App() {
  const imgStyle = [
    "anime.webp",
    "baroque.webp",
    "charcoal-sketch.webp",
    "illustration.webp",
    "line-art.webp",
    "oil-painting.webp",
    "pop-art.webp",
  ];

  const [imageOriginal, setImageOriginal] = useState(null);
  const [style, setStyle] = useState(null);

  const imgRef = useRef(null); // ref a la imagen del user
  const canvasRef = useRef(null);

  const handleClick = async () => {
    const model = new mi.ArbitraryStyleTransferNetwork();

    await model.initialize();

    const result = await model.stylize(imgRef.current, style);
    canvasRef.current.getContext("2d").putImageData(result, 0, 0);
  };

  return (
    <>
      <div>
        <label htmlFor="image-user">Insertar imagen:</label>
        <input
          type="file"
          name="image-user"
          id="image-user"
          onChange={(e) => {
            setImageOriginal(e.target.files[0]);
          }}
        />
        {imageOriginal && (
          <img ref={imgRef} src={URL.createObjectURL(imageOriginal)} />
        )}
        <div className="wii">
          {imgStyle.map((img) => (
            <div key={img} className="img-style">
              <img
                src={`/stylesImage/${img}`}
                alt=""
                onClick={(e) => {
                  setStyle(e.target);
                }}
              />
            </div>
          ))}
        </div>
        <button type="button" onClick={handleClick}>
          Convertir
        </button>
      </div>
      <canvas id="stylized" height={"256px"} ref={canvasRef}></canvas>
    </>
  );
}

export default App;
