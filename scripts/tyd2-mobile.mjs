// Escribe las vistas de celular de Tarifas y Disponibilidad v2 (HTML) para capturarlas a 3x.
import { writeFileSync, mkdirSync } from "node:fs";
import { mobileHTML } from "./recreadas/tyd2.mjs";
mkdirSync("out/tyd2", { recursive: true });
writeFileSync("out/tyd2/mobile-abierta.html", mobileHTML({ dia: 2, abierta: "2041" }));
writeFileSync("out/tyd2/mobile-cerrada.html", mobileHTML({ dia: 2, abierta: null }));
console.log("ok");
