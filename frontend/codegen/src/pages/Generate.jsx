import { useRef, useState } from "react";
import QRPreview from "../components/QRPreview";
import { generateQRCanvas } from "../utils/generateQRCanvas";

const PREVIEW_SIZE = 220;

const Generate = () => {
  const canvasRef = useRef(null);

  const [value, setValue] = useState("https://");
  const [printSize, setPrintSize] = useState(1200);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [level, setLevel] = useState("H");
  const [includeMargin, setIncludeMargin] = useState(true);

  const [logo, setLogo] = useState(null);
  const [logoScale, setLogoScale] = useState(0.22);
  const [logoBg, setLogoBg] = useState(true);
  const [logoRounded, setLogoRounded] = useState(true);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogo(URL.createObjectURL(file));
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;

    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };
  return (
    <section className="min-h-screen flex items-center justify-center mt-14 px-4">
      <div className="w-full max-w-4xl grid gap-6 md:grid-cols-2 rounded-2xl border border-base-300 bg-base-100/80 backdrop-blur-xl p-5 md:p-6">
        {/* Preview */}
        <div className="flex justify-center md:items-start">
          <div className="md:sticky md:top-24">
            <QRPreview
              ref={canvasRef}
              value={value}
              size={PREVIEW_SIZE}
              fgColor={fgColor}
              bgColor={bgColor}
              level={level}
              includeMargin={includeMargin}
              logo={logo}
              logoScale={logoScale}
              logoBg={logoBg}
              logoRounded={logoRounded}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-5">
          {/* Conteúdo */}
          <div>
            <label className="label text-sm">Conteúdo</label>
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="https://exemplo.com"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>

          {/* Aparência */}
          <div className="space-y-4">
            {/* Logo */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Logo</p>

              <input
                type="file"
                accept="image/*"
                className="file-input file-input-bordered w-full"
                onChange={handleLogoUpload}
              />

              {logo && (
                <>
                  <input
                    type="range"
                    min="0.15"
                    max="0.3"
                    step="0.01"
                    value={logoScale}
                    onChange={(e) => setLogoScale(Number(e.target.value))}
                    className="range range-secondary"
                  />

                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      className="checkbox checkbox-secondary checkbox-sm"
                      checked={logoBg}
                      onChange={(e) => setLogoBg(e.target.checked)}
                    />
                    Fundo branco
                  </label>

                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      className="checkbox checkbox-secondary checkbox-sm"
                      checked={logoRounded}
                      onChange={(e) => setLogoRounded(e.target.checked)}
                    />
                    Bordas arredondadas
                  </label>
                </>
              )}
            </div>

            <div>
              <label className="label text-sm">Tamanho para impressão</label>

              <select
                className="select select-bordered w-full"
                value={printSize}
                onChange={(e) => setPrintSize(Number(e.target.value))}
              >
                <option value={800}>Pequeno (800px)</option>
                <option value={1200}>Médio (1200px)</option>
                <option value={2000}>Grande (2000px)</option>
                <option value={3000}>Extra (3000px)</option>
              </select>

              <p className="mt-1 text-xs opacity-60">
                Ideal para impressão em alta qualidade (300dpi)
              </p>
            </div>

            {/* Cores */}
            <div className="flex items-center text-xs justify-between">
              <div className="flex items-center gap-2">
                <span className="opacity-70">QR</span>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="opacity-70">Fundo</span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer"
                />
              </div>
              <div className="flex items-center">
                <label className="flex items-center gap-2 text-xs cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary checkbox-sm"
                    checked={includeMargin}
                    onChange={(e) => setIncludeMargin(e.target.checked)}
                  />
                  Margem
                </label>
              </div>
            </div>
          </div>

          {/* Qualidade */}
          <div>
            <label className="label text-sm">Correção de erro</label>
            <select
              className="select select-bordered w-full"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="L">Baixa</option>
              <option value="M">Média</option>
              <option value="Q">Alta</option>
              <option value="H">Máxima</option>
            </select>
          </div>
          <button onClick={handleDownload} className="btn btn-primary w-full">
            Baixar QR Code
          </button>
        </div>
      </div>
    </section>
  );
};

export default Generate;
