import { Img, staticFile } from "remotion";
import type { PropsWithChildren } from "react";
import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { AppSidebar } from "./AppSidebar";
import { NOTIFICATION_BADGE } from "./sidebar";
import { demo } from "./demo";

/**
 * **El chrome de Pxsol** — topbar oscura + rail lateral.
 *
 * Es idéntico en los ocho productos: lo confirman las tres capturas reales de
 * `assets/capturas/` y el export de Claude Design. Vive una sola vez acá.
 *
 * Que esté compartido es lo que hace que las ocho pantallas se lean como
 * partes del mismo sistema y no como capturas sueltas — el argumento del
 * video. Y es lo que hace que un error se arregle una vez: cuando el rail
 * estaba duplicado dentro del PMS, tenía a Pxsol IA con candado y nadie lo
 * veía desde los otros productos.
 *
 * Ganchos: `pms-topbar`, `omnibox`, `omnibox-caret`, `nav-badge`
 * (`docs/08-ganchos.md`).
 */

const LOGO_ISOTIPO_WHITE = staticFile("ds/pxsol-isotipo-white.svg");

/** Alcance del topbar: empresa · establecimiento · punto de venta. */
const SCOPE = [
  { icon: "building2", label: "EMPRESA", value: demo.empresa },
  { icon: "hotel", label: "ESTABLECIMIENTO", value: demo.establecimiento },
  { icon: "store", label: "PUNTO DE VENTA", value: demo.puntoDeVenta },
] as const;

export const APP_TOPBAR_HEIGHT = 88;
export const APP_SIDEBAR_WIDTH = 108;

export const AppShell: React.FC<
  PropsWithChildren<{
    /** Label del ítem del rail que va resaltado. Ver `activeItemFor()`. */
    readonly activeLabel: string;
    /** Fondo del área de contenido. */
    readonly contentBackground?: string;
    readonly width?: number;
    readonly height?: number;
  }>
> = ({
  activeLabel,
  contentBackground = "#FFFFFF",
  width = 1920,
  height = 1000,
  children,
}) => {
  return (
    <div
      style={{
        width,
        height,
        background: "#0A0A0A",
        borderRadius: 20,
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: `${APP_SIDEBAR_WIDTH}px 1fr`,
        gridTemplateRows: `${APP_TOPBAR_HEIGHT}px 1fr`,
        fontFamily: uiFontFamily,
      }}
    >
      {/* Isotipo en la esquina del rail */}
      <div
        style={{
          gridColumn: 1,
          gridRow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img src={LOGO_ISOTIPO_WHITE} alt="Pxsol" style={{ height: 40, width: "auto" }} />
      </div>

      {/* ── Topbar ─────────────────────────────────────────────────────── */}
      <div
        data-anim="pms-topbar"
        style={{
          gridColumn: 2,
          gridRow: 1,
          display: "flex",
          alignItems: "center",
          gap: 28,
          padding: "0 28px 0 8px",
        }}
      >
        <div
          data-anim="omnibox"
          style={{
            width: 500,
            height: 46,
            borderRadius: 100,
            background: "#232323",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 20px",
          }}
        >
          <Icon name="search" size={20} color="#fff" />
          <span style={{ fontSize: 16, color: "#E8E8E8" }}>Buscar</span>
          <span
            data-anim="omnibox-caret"
            style={{ width: 2, height: 18, background: "#E8E8E8" }}
          />
          <Icon name="chevronDown" size={20} color="#fff" style={{ marginLeft: "auto" }} />
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 34 }}>
          {SCOPE.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  fontWeight: 500,
                  letterSpacing: ".06em",
                  color: "#B8B8B8",
                }}
              >
                <Icon name={s.icon} size={13} />
                {s.label}
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>{s.value}</span>
            </div>
          ))}

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                position: "relative",
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name="bell" size={22} color="#0A0A0A" />
              <span
                data-anim="nav-badge"
                style={{
                  position: "absolute",
                  top: -6,
                  right: -8,
                  background: "#D20A11",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: 100,
                  padding: "2px 7px",
                  border: "2px solid #0A0A0A",
                }}
              >
                {NOTIFICATION_BADGE}
              </span>
            </span>
            {/*
              En la captura real acá hay la **foto de perfil de una persona**.
              Regla dura #3: va un avatar de iniciales, nunca la foto.
            */}
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "linear-gradient(160deg,#5E5E68,#2B2B33)",
                border: "2px solid #3A3A3A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                letterSpacing: ".02em",
              }}
            >
              {demo.usuariaIniciales}
            </span>
          </div>
        </div>
      </div>

      <AppSidebar activeLabel={activeLabel} />

      <main
        style={{
          gridColumn: 2,
          gridRow: 2,
          background: contentBackground,
          borderTopLeftRadius: 22,
          overflow: "hidden",
        }}
      >
        {children}
      </main>
    </div>
  );
};
