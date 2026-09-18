import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { Bar, Bubble, ListRow, PairRow, StatRow, TONE, Tile, tileBase } from "./kit";
import { productRamps } from "../../tokens";
import { colors } from "../../tokens";

/**
 * **Las regiones de los siete productos, en piezas verticales.**
 *
 * Todas armadas con el kit de `kit.tsx`, todas a `TILE_W`, todas con cuerpo de
 * 16px. El zoom que calcula `framing.ts` les da 2,0 y el texto sale a 32px en
 * cuadro, sobre el mínimo de 30 que se lee a 3-4 metros.
 *
 * **Los datos NO se editan** (CLAUDE.md, regla dura #1): salen de
 * `renderVals()` de cada `.dc`, o de los módulos ya transpilados.
 *
 * ## Por qué existieron dos versiones de estas pantallas
 *
 * Las primeras eran anchas (720–1180px), pensadas para verse enteras. Nunca
 * llegaron a verse: `ProductScene` elegía qué montar con `t = frame -
 * startFrame`, y `startFrame` era la llegada **al nodo**, no a la parada. Para
 * cuando la cámara llegaba a la escena ya habían pasado ~150 frames y la
 * cadena de `if` estaba siempre en su última rama — la tarjeta de flujo.
 *
 * Medido: de las 5 paradas de escena, 4 mostraban solo el flujo y la quinta
 * mostraba su pantalla 22 frames de 201, con la animación ya terminada.
 *
 * Estas piezas reciben su `t` **desde su propia parada**, así que se ven.
 */

const uiBase: React.CSSProperties = { fontFamily: uiFontFamily };

// ═════════════════════════════════════════════════════════════════════════
// PMS · 01.B Plano de ocupación · 01.A Panel de bienvenida
// ═════════════════════════════════════════════════════════════════════════

const pms = productRamps.pms;

/** Las habitaciones del plano, con su estado real del PMS. */
export const planRooms = [
  { room: "101", type: "Doble Superior", state: "Ocupada", tone: TONE.ok },
  { room: "102", type: "Doble Superior", state: "Llega hoy", tone: TONE.wait },
  { room: "103", type: "Doble Ejecutiva", state: "Ocupada", tone: TONE.ok },
  { room: "104", type: "Suite Junior", state: "Limpieza", tone: TONE.alert },
  { room: "105", type: "Doble Estándar", state: "Libre", tone: TONE.off },
  { room: "106", type: "Doble Estándar", state: "Sale hoy", tone: TONE.wait },
] as const;

export const PmsOccupancyTile: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = planRooms.length,
}) => (
  <Tile title="Plano de ocupación">
    {planRooms.slice(0, rowsIn).map((r, i) => (
      <ListRow
        key={r.room}
        icon="bedDouble"
        title={`Hab. ${r.room}`}
        subtitle={r.type}
        ramp={pms}
        first={i === 0}
        state={{ label: r.state, fg: r.tone.fg, bg: r.tone.bg }}
      />
    ))}
  </Tile>
);

export const pmsKpis = [
  { label: "OCUPACIÓN DE HOY", value: "82 %", note: "38 de 46 habitaciones" },
  { label: "LLEGADAS", value: "12", note: "4 con web check-in hecho" },
  { label: "SALIDAS", value: "9", note: "2 con late check-out" },
  { label: "EN LIMPIEZA", value: "6", note: "Asignadas al equipo de piso" },
] as const;

export const PmsTodayTile: React.FC<{ readonly progress?: number }> = ({ progress = 1 }) => (
  <Tile title="El día de hoy">
    {pmsKpis.map((k, i) => (
      <StatRow
        key={k.label}
        label={k.label}
        value={progress >= (i + 1) / pmsKpis.length ? k.value : "—"}
        note={k.note}
        first={i === 0}
      />
    ))}
  </Tile>
);

// ═════════════════════════════════════════════════════════════════════════
// MOTOR · 02.D Tarifas y Disponibilidad · 02.F Escenarios · 02.G Conversación
// ═════════════════════════════════════════════════════════════════════════

const motor = productRamps.motor;

export const motorRates = [
  { room: "Doble Superior", plan: "Flexible · desayuno", price: "US$ 220", accent: false },
  { room: "Doble Ejecutiva", plan: "No reembolsable", price: "US$ 198", accent: true },
  { room: "Suite Junior", plan: "Flexible · media pensión", price: "US$ 304", accent: false },
  { room: "Pack experiencia", plan: "Estadía + spa + cena", price: "US$ 412", accent: false },
] as const;

const motorDays = ["lun 10", "mar 11", "mié 12", "jue 13", "vie 14", "sáb 15"] as const;

/** 02.D · el rango de fechas se elige y caen las tarifas. */
export const MotorRatesTile: React.FC<{
  readonly daysIn?: number;
  readonly ratesIn?: number;
}> = ({ daysIn = motorDays.length, ratesIn = motorRates.length }) => (
  <Tile title="Tarifas y Disponibilidad">
    <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
      {motorDays.map((d, i) => {
        const inRange = i < daysIn && i < 5;
        return (
          <span
            key={d}
            data-anim="date-cell"
            style={{
              flex: 1,
              fontSize: 13.5,
              fontWeight: inRange ? 600 : 400,
              textAlign: "center",
              color: inRange ? "#FFFFFF" : "#999999",
              background: inRange ? motor.base : "#F2F2F4",
              borderRadius: 8,
              padding: "9px 0",
            }}
          >
            {d}
          </span>
        );
      })}
    </div>
    {motorRates.slice(0, ratesIn).map((r, i) => (
      <ListRow
        key={r.room}
        icon={r.accent ? "tags" : "bedDouble"}
        title={r.room}
        subtitle={r.plan}
        ramp={motor}
        first={i === 0}
        trailing={r.price}
        trailingTone={r.accent ? motor.dark : "#0A0A0A"}
      />
    ))}
  </Tile>
);

export const motorScenarios = [
  { name: "Fin de semana largo", range: "15/08 → 18/08", rule: "+12 %", state: "Activo" },
  { name: "Última hora", range: "Menos de 48 h", rule: "−8 %", state: "Activo" },
  { name: "Estadía larga", range: "7 noches o más", rule: "−15 %", state: "Activo" },
  { name: "Temporada baja", range: "01/06 → 31/07", rule: "−20 %", state: "Pausado" },
] as const;

/** 02.F · las reglas por intervalo. El diferencial del motor. */
export const MotorScenariosTile: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = motorScenarios.length,
}) => (
  <Tile title="Escenarios" action={{ label: "+ Nuevo", ramp: motor }}>
    {motorScenarios.slice(0, rowsIn).map((s, i) => {
      const activo = s.state === "Activo";
      return (
        <PairRow
          key={s.name}
          title={s.name}
          delta={s.rule}
          // Sube con el acento del producto, baja en verde: un descuento es
          // buena noticia para el huésped.
          deltaTone={s.rule.startsWith("+") ? motor.dark : "#176A46"}
          a={s.range}
          bLabel={activo ? "· Activo" : "· Pausado"}
          first={i === 0}
        />
      );
    })}
  </Tile>
);

export const motorChat = [
  { who: "guest", text: "Hola! Tienen disponibilidad para el 10 al 15 de agosto? Somos 2 adultos." },
  { who: "agent", text: "¡Hola! Sí, tengo disponibilidad para esas fechas. Te paso las opciones:" },
  { who: "agent", text: "Doble Superior · US$ 220 por noche, flexible con desayuno." },
  { who: "guest", text: "Me quedo con la Ejecutiva." },
] as const;

/** 02.G · el agente cotizando con la regla del intervalo ya aplicada. */
export const MotorChatTile: React.FC<{
  readonly bubblesIn?: number;
  readonly showOutcome?: boolean;
}> = ({ bubblesIn = motorChat.length, showOutcome = true }) => (
  <div style={{ ...tileBase, padding: "26px 24px", gap: 11 }}>
    <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A", marginBottom: 6 }}>
      Motor de Reservas
    </span>
    {motorChat.slice(0, bubblesIn).map((m, i) => (
      <Bubble key={i} text={m.text} mine={m.who === "agent"} ramp={motor} />
    ))}
    {showOutcome ? (
      <span
        data-anim="outcome"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 16,
          fontWeight: 600,
          color: "#176A46",
          background: "#E4F4EC",
          borderRadius: 12,
          padding: "13px 15px",
          marginTop: 8,
        }}
      >
        <Icon name="checkCircle2" size={18} />
        Reserva directa · sin comisión de OTA
      </span>
    ) : null}
  </div>
);

// ═════════════════════════════════════════════════════════════════════════
// CHANNEL · 03.A Canales de venta · 03.C Sincronizar masivamente
// ═════════════════════════════════════════════════════════════════════════

const channel = productRamps.channel;

export const channelList = [
  { name: "Booking.com", rooms: "14 habitaciones" },
  { name: "Expedia", rooms: "14 habitaciones" },
  { name: "Airbnb", rooms: "8 habitaciones" },
  { name: "Despegar", rooms: "14 habitaciones" },
  { name: "Google Hotels", rooms: "14 habitaciones" },
] as const;

/** 03.A · los canales conectados, sincronizándose en cascada. */
export const ChannelListTile: React.FC<{ readonly syncedRows?: number }> = ({
  syncedRows = channelList.length,
}) => (
  <Tile title="Canales de venta">
    {channelList.map((c, i) => {
      const done = i < syncedRows;
      return (
        <ListRow
          key={c.name}
          icon="globe"
          title={c.name}
          subtitle={c.rooms}
          ramp={channel}
          first={i === 0}
          state={
            done
              ? { label: "Sincronizado", fg: TONE.ok.fg, bg: TONE.ok.bg }
              : { label: "En cola", fg: TONE.off.fg, bg: TONE.off.bg }
          }
        />
      );
    })}
  </Tile>
);

/** Los 7 meses del rango de 03.C, de AGO 2026 a FEB 2027. */
const SYNC_MONTHS = [
  { label: "AGO", year: "26", order: 0 },
  { label: "SEP", year: "26", order: 1 },
  { label: "OCT", year: "26", order: 2 },
  { label: "NOV", year: "26", order: 3 },
  { label: "DIC", year: "26", order: 4 },
  { label: "ENE", year: "27", order: 5 },
  { label: "FEB", year: "27", order: 6 },
  { label: "MAR", year: "27", order: -1 },
  { label: "ABR", year: "27", order: -1 },
] as const;

export const RANGE_MONTHS_TILE = 7;

/**
 * **03.C · Sincronizar masivamente — la joya del producto.**
 *
 * La nota del propio `.dc`: *"se elige un rango de siete meses y se empuja
 * todo a los canales conectados. Los meses se pintan en secuencia y el
 * contador cuenta hacia arriba."*
 *
 * Es la contraprueba directa del beat 3 de la intro —*"cada canal, un mundo
 * aparte"*—: un cambio de tarifa se carga una vez y sale a todos lados.
 */
export const ChannelBulkSyncTile: React.FC<{
  readonly monthsPainted?: number;
  readonly applied?: boolean;
}> = ({ monthsPainted = RANGE_MONTHS_TILE, applied = true }) => (
  <Tile title="Sincronizar masivamente">
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
      {SYNC_MONTHS.map((m) => {
        const inRange = m.order >= 0 && m.order < monthsPainted;
        const isEdge = inRange && (m.order === 0 || m.order === RANGE_MONTHS_TILE - 1);
        return (
          <span
            key={`${m.label}${m.year}`}
            data-anim="sync-month"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
              padding: "13px 0",
              borderRadius: 10,
              fontSize: 16,
              fontWeight: isEdge ? 700 : inRange ? 600 : 400,
              color: isEdge ? "#FFFFFF" : inRange ? "#0A0A0A" : "#999999",
              background: isEdge ? colors.red : inRange ? "#FBD9DB" : "#F7F7F8",
            }}
          >
            {m.label}
            <span style={{ fontSize: 12, opacity: 0.75 }}>{m.year}</span>
          </span>
        );
      })}
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginTop: 20,
        paddingTop: 16,
        borderTop: "1px solid #ECECF1",
      }}
    >
      <Icon name="calendar" size={19} color="#555555" />
      <span data-anim="counter" style={{ fontSize: 18, fontWeight: 700, color: "#0A0A0A" }}>
        {monthsPainted} {monthsPainted === 1 ? "mes" : "meses"}
      </span>
      <span
        data-anim="sync-apply"
        style={{
          marginLeft: "auto",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: ".04em",
          color: "#FFFFFF",
          background: colors.red,
          borderRadius: 9,
          padding: "11px 22px",
          transform: applied ? "translateY(1px)" : "none",
          opacity: applied ? 0.92 : 1,
        }}
      >
        APLICAR
      </span>
    </div>
    <span style={{ fontSize: 15, color: "#555555", marginTop: 10 }}>
      08/2026 → 02/2027 · a los 18 canales conectados
    </span>
  </Tile>
);

// ═════════════════════════════════════════════════════════════════════════
// WEB · 08.A Gestor de sitios · 08.D Analytics
// ═════════════════════════════════════════════════════════════════════════

const web = productRamps.web;

export const webPages = [
  { label: "Inicio", slug: "/", icon: "home" },
  { label: "Habitaciones", slug: "/habitaciones", icon: "bedDouble" },
  { label: "Servicios", slug: "/servicios", icon: "star" },
  { label: "Promociones", slug: "/promociones", icon: "gift" },
  { label: "Ubicación y Contacto", slug: "/contacto", icon: "phone" },
] as const;

export const WebPagesTile: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = webPages.length,
}) => (
  <Tile title="Gestor de sitios" action={{ label: "+ Página", ramp: web }}>
    {webPages.slice(0, rowsIn).map((p, i) => (
      <ListRow
        key={p.slug}
        icon={p.icon}
        title={p.label}
        subtitle={p.slug}
        ramp={web}
        first={i === 0}
        state={{ label: "Publicada", fg: TONE.ok.fg, bg: TONE.ok.bg }}
      />
    ))}
  </Tile>
);

/**
 * 08.D · el embudo con eventos GA4.
 *
 * Los anchos del `.dc` son proporcionales de verdad (100 % → 0,5 %), así que
 * los dos últimos escalones desaparecerían. Se dibujan con piso de 3 % para
 * que existan; el número exacto queda al lado y no se toca.
 */
export const webFunnel = [
  { label: "Buscaron habitaciones", value: "3.105", width: 100 },
  { label: "Encontraron disponibilidad", value: "260", width: 8.4 },
  { label: "Agregaron al carrito", value: "51", width: 1.7 },
  { label: "Completaron reserva", value: "13", width: 0.5 },
] as const;

export const WebFunnelTile: React.FC<{
  readonly stepsIn?: number;
  readonly grow?: number;
}> = ({ stepsIn = webFunnel.length, grow = 1 }) => (
  <Tile title="Del buscador al pago" gap={16}>
    {webFunnel.slice(0, stepsIn).map((f) => (
      <div key={f.label} data-anim="funnel-step" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>{f.label}</span>
          <span
            style={{ fontFamily: displayFontFamily, fontSize: 23, fontWeight: 600, color: "#0A0A0A" }}
          >
            {f.value}
          </span>
        </span>
        <Bar pct={Math.max(3, f.width) * grow} ramp={web} track={false} height={14} />
      </div>
    ))}
  </Tile>
);

// ═════════════════════════════════════════════════════════════════════════
// CRM · 06.A Bandeja · 06.B Plantillas
// ═════════════════════════════════════════════════════════════════════════

const crm = productRamps.crm;

export const crmThreads = [
  { name: "Camila Ferreyra", subject: "Consulta por disponibilidad", channel: "Correo", icon: "mail" },
  { name: "Tomás Bidegain", subject: "Cambio de fechas", channel: "WhatsApp", icon: "messageCircle" },
  { name: "Renata Ovalle", subject: "Factura de la estadía", channel: "Correo", icon: "mail" },
  { name: "Ignacio Peralta", subject: "Traslado desde el aeropuerto", channel: "WhatsApp", icon: "messageCircle" },
  { name: "Booking.com", subject: "Consulta del huésped", channel: "Booking", icon: "plane" },
] as const;

/** 06.A · tres canales cayendo en la misma bandeja. Ese es el argumento. */
export const CrmInboxTile: React.FC<{
  readonly rowsIn?: number;
  readonly opened?: number;
}> = ({ rowsIn = crmThreads.length, opened = -1 }) => (
  <Tile title="Bandeja de entrada">
    {crmThreads.slice(0, rowsIn).map((t, i) => (
      <ListRow
        key={t.name}
        icon={t.icon}
        title={t.name}
        subtitle={t.subject}
        ramp={crm}
        first={i === 0}
        highlight={i === opened}
        state={{ label: t.channel, fg: "#7A6600", bg: "rgba(241,194,0,.22)" }}
      />
    ))}
  </Tile>
);

export const crmTemplates = [
  { name: "Web check-in", use: "Antes de la llegada" },
  { name: "Medios de pago", use: "Consulta comercial" },
  { name: "Factura de la estadía", use: "Post check-out" },
  { name: "Política de cancelación", use: "Consulta comercial" },
] as const;

/** 06.B · la respuesta no se escribe, se elige. */
export const CrmTemplatesTile: React.FC<{
  readonly rowsIn?: number;
  readonly picked?: number;
  readonly assigned?: boolean;
}> = ({ rowsIn = crmTemplates.length, picked = -1, assigned = false }) => (
  <Tile title="Responder con plantilla">
    <span
      data-anim="assign"
      style={{
        alignSelf: "flex-start",
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontSize: 15.5,
        fontWeight: 600,
        color: assigned ? TONE.ok.fg : TONE.off.fg,
        background: assigned ? TONE.ok.bg : TONE.off.bg,
        borderRadius: 100,
        padding: "9px 15px",
        marginBottom: 12,
      }}
    >
      <Icon name="userCheck" size={16} />
      {assigned ? "Recepción · Sofía" : "Sin responsable"}
    </span>
    {crmTemplates.slice(0, rowsIn).map((t, i) => (
      <ListRow
        key={t.name}
        icon="fileText"
        title={t.name}
        subtitle={t.use}
        ramp={crm}
        first={i === 0}
        highlight={i === picked}
      />
    ))}
  </Tile>
);

// ═════════════════════════════════════════════════════════════════════════
// ERP · 09.A Caja Diaria · 09.E venta y stock · 09.D Inventario
// ═════════════════════════════════════════════════════════════════════════

const erp = productRamps.erp;
const pos = productRamps.pos;

export const erpAccounts = [
  { label: "Efectivo", detail: "Caja recepción", value: "$ 184.500", icon: "banknote" },
  { label: "Tarjeta de crédito", detail: "Posnet · lote 0042", value: "$ 1.246.800", icon: "creditCard" },
  { label: "Mercado Pago", detail: "Cuenta del hotel", value: "$ 392.150", icon: "dollarSign" },
  { label: "LINK", detail: "Transferencias", value: "$ 118.900", icon: "landmark" },
] as const;

/** 09.A · cada cobro cae en la cuenta que lo recaudó. */
export const ErpCashTile: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = erpAccounts.length,
}) => (
  <Tile title="Caja del día">
    {erpAccounts.slice(0, rowsIn).map((a, i) => (
      <ListRow
        key={a.label}
        icon={a.icon}
        title={a.label}
        subtitle={a.detail}
        ramp={erp}
        first={i === 0}
        trailing={a.value}
      />
    ))}
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontSize: 15.5,
        fontWeight: 600,
        color: erp.dark,
        background: erp.light,
        borderRadius: 100,
        padding: "10px 15px",
        alignSelf: "flex-start",
        marginTop: 14,
      }}
    >
      <Icon name="fileCheck" size={16} />
      Comprobante con CAE
    </span>
  </Tile>
);

/** La receta del trago. Cada línea baja del depósito sola. */
export const erpRecipe = [
  { item: "Gin", before: "12.400 ml", after: "12.340 ml" },
  { item: "Agua tónica", before: "184 UNI", after: "183 UNI" },
  { item: "Lima", before: "62 UNI", after: "61,5 UNI" },
] as const;

/**
 * 09.E + 09.F · la venta del bar bajando el stock.
 *
 * El orden es la causa: primero el ticket, después el depósito moviéndose
 * solo. Al revés no se entiende de dónde sale el descuento.
 */
export const ErpPosSaleTile: React.FC<{
  readonly sold?: boolean;
  readonly dropped?: number;
}> = ({ sold = true, dropped = erpRecipe.length }) => (
  <Tile title="Bar · Mesa 4">
    <div
      data-anim="pos-sale"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 13,
        padding: "16px 15px",
        borderRadius: 14,
        background: sold ? pos.light : "#F7F7F8",
        marginBottom: 16,
      }}
    >
      <Icon name="martini" size={24} color={pos.dark} />
      <span style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
        <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>Gin tonic</span>
        <span style={{ fontSize: 15.5, color: "#555555" }}>
          {sold ? "Cargado a la habitación 214" : "Sin asociar"}
        </span>
      </span>
      <span style={{ fontSize: 19, fontWeight: 700, color: "#0A0A0A" }}>$ 8.400</span>
    </div>

    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontSize: 17,
        fontWeight: 700,
        color: "#0A0A0A",
        marginBottom: 4,
      }}
    >
      <Icon name="packageMinus" size={19} />
      Depósito
    </span>

    {erpRecipe.map((r, i) => {
      const done = i < dropped;
      return (
        <div
          key={r.item}
          data-anim="stock-drop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "14px 0",
            borderTop: i === 0 ? "none" : "1px solid rgba(0,0,23,.08)",
          }}
        >
          <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
            {r.item}
          </span>
          {/* El valor viejo tachado al lado del nuevo: se ve el descuento, no
              solo el resultado. */}
          <span
            style={{ fontSize: 16, color: "#999999", textDecoration: done ? "line-through" : "none" }}
          >
            {r.before}
          </span>
          {done ? (
            <>
              <Icon name="arrowRight" size={16} color="#555555" />
              <span style={{ fontSize: 17, fontWeight: 700, color: pos.dark }}>{r.after}</span>
            </>
          ) : null}
        </div>
      );
    })}
  </Tile>
);

export const erpBalances = [
  { label: "EFECTIVO ARS", value: "$ 72.947.717" },
  { label: "TARJETAS", value: "$ 564.742.874" },
  { label: "A PAGAR", value: "-$ 54.069", tone: colors.red },
] as const;

/** 09.C · los saldos del período. */
export const ErpBalancesTile: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = erpBalances.length,
}) => (
  <Tile title="Saldos del período">
    {erpBalances.slice(0, rowsIn).map((b, i) => (
      <StatRow key={b.label} label={b.label} value={b.value} first={i === 0} tone={"tone" in b ? b.tone : undefined} />
    ))}
  </Tile>
);

export { uiBase };
