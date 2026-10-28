// 200 → "200 ml", 1250 → "1.25 L"
export const formatSize = (ml) => (ml >= 1000 ? `${ml / 1000} L` : `${ml} ml`);
