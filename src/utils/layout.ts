export function gridMetrics(
  width: number,
  minimum: number,
  maximum: number,
  gap = 16,
  fontScale = 1,
) {
  const available = Math.max(0, width);
  const columns = Math.max(
    1,
    Math.min(
      maximum,
      Math.floor((available + gap) / (minimum * Math.max(1, fontScale) + gap)),
    ),
  );
  return {
    columns,
    itemWidth: Math.max(0, (available - gap * (columns - 1)) / columns),
  };
}
export function windowLayout(width: number, height: number, fontScale = 1) {
  return {
    padding: width < 360 ? 12 : 20,
    rail: width > height * 1.2 && height < 600 && height / fontScale >= 320,
  };
}
