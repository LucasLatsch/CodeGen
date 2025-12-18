import { QRCodeCanvas } from "qrcode.react";
import { forwardRef } from "react";

const QRPreview = forwardRef(
  (
    {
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
    },
    canvasRef
  ) => {
    return (
      <div className="rounded-xl border border-base-300 bg-base-200 p-5 flex justify-center items-center">
        <div className="relative">
          <QRCodeCanvas
            ref={canvasRef}
            value={value || " "}
            size={size}
            fgColor={fgColor}
            bgColor={bgColor}
            level={level}
            includeMargin={includeMargin}
          />

          {logo && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className={`${logoBg ? "bg-white p-1" : ""} ${
                  logoRounded ? "rounded-md" : ""
                }`}
                style={{
                  width: size * logoScale,
                  height: size * logoScale,
                }}
              >
                <img
                  src={logo}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
);

export default QRPreview;
