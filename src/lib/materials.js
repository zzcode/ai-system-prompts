// Area/volume estimates, not layout or structural design. Round only at purchase boundaries.
const positive = values => values.every(n => Number.isFinite(n) && n > 0);
const roundUp = n => Math.ceil(n - 8 * Number.EPSILON * Math.abs(n));
export function tileEstimate(length, width, tileLength, tileWidth, waste, perBox, price) {
  if (!positive([length, width, tileLength, tileWidth, perBox]) || !Number.isInteger(perBox) || !Number.isFinite(waste) || waste < 0 || waste > 100 || (price !== null && (!Number.isFinite(price) || price < 0))) return null;
  const area = length * width, tileArea = tileLength * tileWidth / 144;
  const orderArea = area * (1 + waste / 100);
  const tiles = roundUp(orderArea / tileArea), boxes = roundUp(tiles / perBox);
  const purchased = boxes * perBox, cost = price === null ? null : boxes * price;
  if (!positive([area, tileArea, orderArea]) || ![tiles, boxes, purchased].every(Number.isSafeInteger) || (cost !== null && !Number.isFinite(cost))) return null;
  return {area, tileArea, orderArea, baseTiles: roundUp(area / tileArea), tiles, boxes, purchased, cost};
}
export function concreteBagCount(cubicFeet, yieldPerBag) {
  if (!positive([cubicFeet, yieldPerBag])) return null;
  const count = Math.max(1, roundUp(cubicFeet / yieldPerBag));
  return Number.isSafeInteger(count) ? count : null;
}
export function concreteEstimate(length, width, depth, waste, price = null) {
  if (!positive([length, width, depth]) || !Number.isFinite(waste) || waste < 0 || waste > 100 || (price !== null && (!Number.isFinite(price) || price < 0))) return null;
  const base = length * width * depth / 12, cubicFeet = base * (1 + waste / 100), yards = cubicFeet / 27;
  const bags = Object.fromEntries([[40,.30],[50,.375],[60,.45],[80,.60]].map(([size,yieldPerBag]) => [size,roundUp(cubicFeet/yieldPerBag)]));
  const cost = price === null ? null : yards * price;
  if (!positive([base,cubicFeet,yards]) || !Object.values(bags).every(Number.isSafeInteger) || (cost !== null && !Number.isFinite(cost))) return null;
  return {base, cubicFeet, yards, bags, cost};
}
export function paintEstimate(length, width, height, coats, doors, windows, doorArea, windowArea, coverage, ceiling) {
  if (!positive([length,width,height,coverage]) || ![1,2,3].includes(coats) || ![doors,windows].every(n => Number.isSafeInteger(n) && n >= 0) || ![doorArea,windowArea].every(n => Number.isFinite(n) && n >= 0) || ![0,1].includes(ceiling)) return null;
  const walls = 2 * (length + width) * height, openings = doors * doorArea + windows * windowArea;
  if (openings >= walls) return null;
  const ceilingArea = ceiling ? length * width : 0, net = walls - openings + ceilingArea;
  const coated = net * coats, gallons = coated / coverage, purchase = roundUp(gallons);
  if (!positive([walls,net,coated,gallons]) || !Number.isSafeInteger(purchase)) return null;
  return {walls, openings, ceilingArea, net, coated, gallons, purchase};
}

export function postHoleEstimate(diameter, fillDepth, postWidth, count, waste, roundPost) {
  if (!positive([diameter, fillDepth, postWidth]) || !Number.isSafeInteger(count) || count < 1 ||
      !Number.isFinite(waste) || waste < 0 || waste > 100 || ![0, 1].includes(roundPost)) return null;
  const diagonal = roundPost ? postWidth : Math.SQRT2 * postWidth;
  if (diagonal >= diameter) return null;
  const holeArea = Math.PI * (diameter / 2) ** 2;
  const postArea = roundPost ? Math.PI * (postWidth / 2) ** 2 : postWidth ** 2;
  const perHole = (holeArea - postArea) * fillDepth / 1728;
  const cubicFeet = perHole * count * (1 + waste / 100);
  if (!positive([perHole, cubicFeet])) return null;
  return {perHole, cubicFeet, area: holeArea * count / 144};
}

// Round 3 (2026-12-14): mulch / gravel / deck-board estimates.
// Densities and compaction are planning values, editable on the pages.
const pct = (n) => Number.isFinite(n) && n >= 0 && n <= 100;
const optPrice = (n) => n === null || n === undefined || (Number.isFinite(n) && n >= 0);
export function mulchEstimate({ areaSqFt = null, lengthFt = null, widthFt = null, depthIn = 3, bagCuFt = 2, wastePercent = 10, bagPrice = null, bulkPricePerCuYd = null } = {}) {
  const area = areaSqFt != null && areaSqFt !== '' ? Number(areaSqFt)
    : (lengthFt != null && widthFt != null ? Number(lengthFt) * Number(widthFt) : NaN);
  if (!positive([area, depthIn, bagCuFt]) || !pct(wastePercent) || !optPrice(bagPrice) || !optPrice(bulkPricePerCuYd)) return null;
  const cubicFeet = area * depthIn / 12;
  const cubicYards = cubicFeet / 27;
  const orderCubicFeet = cubicFeet * (1 + wastePercent / 100);
  const netBags = roundUp(cubicFeet / bagCuFt);
  const bags = roundUp(orderCubicFeet / bagCuFt);
  const bagCost = bagPrice == null ? null : bags * bagPrice;
  const bulkCubicYards = orderCubicFeet / 27;
  const bulkCost = bulkPricePerCuYd == null ? null : bulkCubicYards * bulkPricePerCuYd;
  const breakEvenBagPrice = bulkPricePerCuYd == null ? null : bulkCost / bags;
  if (![netBags, bags].every(Number.isSafeInteger)) return null;
  return { area, cubicFeet, cubicYards, orderCubicFeet, bulkCubicYards, netBags, bags, bagCost, bulkCost, breakEvenBagPrice };
}
export function gravelEstimate({ lengthFt, widthFt, depthIn = 4, densityTonsPerCuYd = 1.4, wastePercent = 5, compactionPercent = 10, pricePerTon = null } = {}) {
  if (!positive([lengthFt, widthFt, depthIn, densityTonsPerCuYd]) || !pct(wastePercent) || !pct(compactionPercent) || !optPrice(pricePerTon)) return null;
  const area = lengthFt * widthFt;
  const netCubicYards = area * depthIn / 324;
  // Waste and compaction stack multiplicatively, not additively.
  const orderCubicYards = netCubicYards * (1 + wastePercent / 100) * (1 + compactionPercent / 100);
  const tons = orderCubicYards * densityTonsPerCuYd;
  const netTons = netCubicYards * densityTonsPerCuYd;
  const cost = pricePerTon == null ? null : tons * pricePerTon;
  return { area, netCubicYards, orderCubicYards, tons, netTons, cost };
}
export function deckEstimate({ deckLengthFt, deckWidthFt, runAlong = 'length', boardWidthIn = 5.5, gapIn = 0.125, boardLengthFt = 16, wastePercent = 10, joistSpacingIn = 16, pricePerBoard = null } = {}) {
  if (!positive([deckLengthFt, deckWidthFt, boardWidthIn, boardLengthFt, joistSpacingIn]) || !Number.isFinite(gapIn) || gapIn < 0 || gapIn > 1 || !pct(wastePercent) || !optPrice(pricePerBoard)) return null;
  const runFt = runAlong === 'width' ? deckWidthFt : deckLengthFt;
  const acrossFt = runAlong === 'width' ? deckLengthFt : deckWidthFt;
  const rows = roundUp((acrossFt * 12 + gapIn) / (boardWidthIn + gapIn));
  const boardsPerRow = roundUp(runFt / boardLengthFt);
  const netBoards = rows * boardsPerRow;
  const boards = roundUp(netBoards * (1 + wastePercent / 100));
  const joists = Math.floor(runFt * 12 / joistSpacingIn) + 1;
  const screws = rows * joists * 2;
  const screwsWithWaste = roundUp(screws * (1 + wastePercent / 100));
  const cost = pricePerBoard == null ? null : boards * pricePerBoard;
  if (![rows, boardsPerRow, netBoards, boards, screws].every(Number.isSafeInteger)) return null;
  return { runFt, acrossFt, rows, boardsPerRow, netBoards, boards, joists, screws, screwsWithWaste, cost, seamsPerRow: boardsPerRow - 1, offcutFt: boardsPerRow * boardLengthFt - runFt };
}
