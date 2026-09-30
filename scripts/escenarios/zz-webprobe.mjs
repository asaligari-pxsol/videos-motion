const PMS = "11%20Navegador%20PMS.dc.html";
const D = `(() => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode.textContent.trim(); if (!t) continue; const r = w.currentNode.parentElement.getBoundingClientRect(); if (r.width && r.left > 100) out.push(Math.round(r.left)+','+Math.round(r.top)+' '+w.currentNode.parentElement.tagName+' '+t.slice(0,60)); } return out.join(String.fromCharCode(10)); })()`;
export const ESCENARIOS = {
  zzWebProbe: [["abrir", PMS, ["screen=rrss"]], ["dump", "rrss", D], ["abrir", PMS, ["screen=mylinks"]], ["dump", "mylinks", D], ["abrir", PMS, ["screen=adsinv"]], ["dump", "adsinv", D]],
};
