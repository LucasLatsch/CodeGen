import { QRCodeCanvas } from "qrcode.react";
import { createRoot } from "react-dom/client";

export const generateQRCanvas = async ({
  value,
  size,
  fgColor,
  bgColor,
  level,
  includeMargin,
  logo,
  logoScale,
  logoBg,
  logoRounded,
}) => {
  return new Promise((resolve) => {
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    document.body.appendChild(container);

    const root = createRoot(container);

    root.render(
      <div style={{ position: "relative", width: size, height: size }}>
        <QRCodeCanvas
          value={value || " "}
          size={size}
          fgColor={fgColor}
          bgColor={bgColor}
          level={level}
          includeMargin={includeMargin}
        />

        {logo && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: size * logoScale,
                height: size * logoScale,
                background: logoBg ? "#fff" : "transparent",
                borderRadius: logoRounded ? 8 : 0,
                padding: logoBg ? 4 : 0,
              }}
            >
              <img
                src={logo}
                style={{ width: "100%", height: "100%" }}
                alt=""
              />
            </div>
          </div>
        )}
      </div>
    );

    requestAnimationFrame(() => {
      const canvas = container.querySelector("canvas");
      resolve(canvas);
      root.unmount();
      container.remove();
    });
  });
};
