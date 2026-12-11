// Ordered (Bayer 4x4) dither for photos: dark -> signal blue, light -> paper, 2px cells.
// Chrome cannot reference SVG filters in external files, so the filter is injected into the page;
// style.css points --media-filter at #bd-dither (an unknown reference leaves photos unfiltered).
const B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const CELL = 2;

const tile = () => {
  let rects = '';
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const g = Math.round(((B[y][x] + 0.5) / 16) * 255);
    rects += `<rect x="${x * CELL}" y="${y * CELL}" width="${CELL}" height="${CELL}" fill="rgb(${g},${g},${g})"/>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${4 * CELL}" height="${4 * CELL}" shape-rendering="crispEdges">${rects}</svg>`)}`;
};

export default function mount({ doc }) {
  const css = getComputedStyle(doc.documentElement);
  const ink = css.getPropertyValue('--dither-ink').trim() || '#0000f2';
  const paper = css.getPropertyValue('--dither-paper').trim() || '#f8f8f5';
  const s = 4 * CELL;
  const holder = doc.createElement('div');
  holder.setAttribute('aria-hidden', 'true');
  holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  // lum + bayer - 0.5 >= 0.5  <=>  lum > 1 - bayer: the pixel turns paper.
  holder.innerHTML = `<svg width="0" height="0"><filter id="bd-dither" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .3 .59 .11 0 0" result="lum"/>
<feImage href="${tile()}" x="0" y="0" width="${s}" height="${s}" result="t"/><feTile in="t" result="bayer"/>
<feColorMatrix in="bayer" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="b"/>
<feComposite in="lum" in2="b" operator="arithmetic" k2="1" k3="1" k4="-0.5" result="sum"/>
<feComponentTransfer in="sum" result="mask"><feFuncA type="discrete" tableValues="0 1"/></feComponentTransfer>
<feFlood flood-color="${paper}" result="paper"/><feFlood flood-color="${ink}" result="ink"/>
<feComposite in="paper" in2="mask" operator="in" result="lit"/><feComposite in="lit" in2="ink" operator="over"/>
</filter></svg>`;
  doc.body.append(holder);
  return () => holder.remove();
}
