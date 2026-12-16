/** Фото со стока Pexels (бесплатная лицензия, без водяных знаков). */
export function pexels(id: number, width = 1100, height = 760): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}`;
}

export const photos = {
  hero: pexels(8986035, 1600, 1100),
  workshop: pexels(33814734, 1400, 900),
  workshopWide: pexels(34337558, 1400, 900),
  mechanic: pexels(8986132, 1100, 900),
  lift: pexels(8986130, 1200, 900),
} as const;
