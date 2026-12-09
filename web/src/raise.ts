export function getRaiseBonusHan(stake: number): number {
  if (!Number.isSafeInteger(stake) || stake < 1000 || stake % 1000 !== 0) {
    throw new RangeError("レイズ額は1000点以上の1000点単位で指定してください。");
  }

  let multiplier = stake / 1000;
  let doublings = 0;
  while (multiplier >= 2) {
    multiplier = Math.floor(multiplier / 2);
    doublings += 1;
  }
  return doublings * 2;
}
