import { ImageResponse } from "next/og";

export const alt = "Zpay by Fraternize — Sistema Cashless para Eventos";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #002B36 0%, #002029 55%, #00151C 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 18,
                backgroundColor: "#CC5500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 42,
                fontWeight: 800,
                color: "#002B36",
              }}
            >
              Z
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                Zpay
              </span>
              <span
                style={{
                  fontSize: 18,
                  color: "#9BB4BC",
                  marginTop: 2,
                }}
              >
                by Fraternize
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 999,
              border: "1px solid rgba(204, 85, 0, 0.55)",
              backgroundColor: "rgba(204, 85, 0, 0.16)",
              padding: "10px 22px",
              fontSize: 20,
              fontWeight: 600,
              color: "#FFB480",
            }}
          >
            Sistema Cashless com QR Code
          </div>
        </div>

        {/* Main Message */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Chega de fichas, filas e falta de controle no seu evento.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#C6D8DD",
            }}
          >
            Mais segurança, agilidade no atendimento e gestão financeira em
            tempo real — proporcionando momentos fraternos.
          </div>
        </div>

        {/* Bottom Footer Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "#9BB4BC",
          }}
        >
          <span style={{ color: "#F48A42", fontWeight: 700 }}>
            fraternize.com.br
          </span>
          <span>@zpay.fraternize</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
