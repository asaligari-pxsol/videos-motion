// SVG de Lucide (la librería del PMS) como strings, para las pantallas recreadas.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";
export const ic = (name, size = 20, color = "currentColor", sw = 2) =>
  renderToStaticMarkup(createElement(L[name], { size, color, strokeWidth: sw }));
