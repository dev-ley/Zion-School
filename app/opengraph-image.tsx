
import { ImageResponse } from "next/og";

export const alt =
  "Zion School — O futuro começa com princípios eternos.";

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
          position: "relative",
          overflow: "hidden",
          background: "#F7F3EA",
          fontFamily: "Arial",
        }}
      >
        {/* Decoração de fundo */}
        <div
          style={{
            position: "absolute",
            width: 650,
            height: 650,
            borderRadius: "50%",
            background: "#033C24",
            opacity: 0.05,
            top: -390,
            right: -100,
            display: "flex",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 450,
            height: 450,
            borderRadius: "50%",
            border: "2px solid #DDB055",
            opacity: 0.25,
            bottom: -300,
            left: -100,
            display: "flex",
          }}
        />

        {/* Faixa lateral */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 18,
            height: "100%",
            background: "#8E2637",
            display: "flex",
          }}
        />

        {/* Conteúdo principal */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            padding: "52px 65px",
            position: "relative",
          }}
        >
          {/* Marca */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              {/* Símbolo da escola */}
              <div
                style={{
                  width: 58,
                  height: 65,
                  borderRadius: "12px 12px 22px 22px",
                  background: "#033C24",
                  border: "3px solid #DDB055",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 37,
                  fontWeight: 800,
                }}
              >
                Z
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontSize: 35,
                    fontWeight: 800,
                    letterSpacing: 3,
                    color: "#033C24",
                    lineHeight: 1,
                  }}
                >
                  ZION
                </span>

                <span
                  style={{
                    marginTop: 7,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 4,
                    color: "#8E2637",
                  }}
                >
                  SCHOOL
                </span>
              </div>
            </div>

            {/* Identificação */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                border: "1px solid #DDB055",
                borderRadius: 30,
                padding: "12px 20px",
                color: "#033C24",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 50,
                  background: "#8E2637",
                  display: "flex",
                }}
              />
              EDUCAÇÃO CRISTÃ
            </div>
          </div>

          {/* Conteúdo */}
          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 20,
            }}
          >
            {/* Texto */}
            <div
              style={{
                width: 690,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: "#8E2637",
                  marginBottom: 20,
                  display: "flex",
                }}
              >
                EXCELÊNCIA • PRINCÍPIOS • PROPÓSITO
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontSize: 59,
                  fontWeight: 800,
                  lineHeight: 1.12,
                  letterSpacing: -2,
                  color: "#033C24",
                }}
              >
                <span>O futuro começa</span>
                <span>com princípios</span>
                <span
                  style={{
                    color: "#8E2637",
                    marginTop: 5,
                  }}
                >
                  eternos.
                </span>
              </div>

              <div
                style={{
                  marginTop: 24,
                  maxWidth: 620,
                  fontSize: 19,
                  lineHeight: 1.5,
                  color: "#666666",
                  display: "flex",
                }}
              >
                Educação cristã, excelência acadêmica e formação integral
                para preparar alunos para a vida.
              </div>

              {/* Chamada */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginTop: 28,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "14px 24px",
                    borderRadius: 30,
                    background: "#8E2637",
                    color: "#FFFFFF",
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  Conheça nossa escola
                </div>

                <span
                  style={{
                    fontSize: 13,
                    color: "#777777",
                  }}
                >
                  Formação para a vida.
                </span>
              </div>
            </div>

            {/* Elemento visual */}
            <div
              style={{
                width: 310,
                height: 350,
                borderRadius: 30,
                background:
                  "linear-gradient(145deg, #0B5A37 0%, #033C24 65%, #022719 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                marginLeft: 15,
              }}
            >
              {/* Círculos decorativos */}
              <div
                style={{
                  position: "absolute",
                  width: 260,
                  height: 260,
                  border: "2px solid rgba(221,176,85,0.4)",
                  borderRadius: "50%",
                  display: "flex",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  width: 190,
                  height: 190,
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  width: 160,
                  height: 160,
                  borderRadius: "50%",
                  background: "#8E2637",
                  opacity: 0.25,
                  top: -70,
                  right: -50,
                  display: "flex",
                }}
              />

              {/* Símbolo central */}
              <div
                style={{
                  position: "relative",
                  width: 145,
                  height: 165,
                  borderRadius: "25px 25px 55px 55px",
                  border: "5px solid #DDB055",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 110,
                  fontWeight: 800,
                }}
              >
                Z
              </div>

              {/* Identificação inferior */}
              <div
                style={{
                  position: "absolute",
                  bottom: 25,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: 17,
                    fontWeight: 700,
                    letterSpacing: 4,
                  }}
                >
                  ZION SCHOOL
                </span>

                <span
                  style={{
                    color: "#EBC978",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: 3,
                    marginTop: 7,
                  }}
                >
                  EDUCAÇÃO COM PROPÓSITO
                </span>
              </div>
            </div>
          </div>

          {/* Rodapé */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #DDD5C7",
              paddingTop: 17,
            }}
          >
            <span
              style={{
                color: "#777777",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 600,
              }}
            >
              O FUTURO COMEÇA COM PRINCÍPIOS ETERNOS.
            </span>

            <span
              style={{
                color: "#8E2637",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 700,
              }}
            >
              ZION SCHOOL
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
