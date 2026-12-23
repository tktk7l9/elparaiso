// Photos on /library, in display order.
// Kept free of React so it can be tested without rendering.

export type LibraryPhoto = {
  src: string
  /** What the photo shows, for people who cannot see it. */
  alt: string
}

const photo = (number: number, alt: string): LibraryPhoto => ({
  src: `/images/library/image${String(number).padStart(4, '0')}.webp`,
  alt,
})

export const LIBRARY_PHOTOS: readonly LibraryPhoto[] = [
  photo(1, '山の向こうに日が沈み、下からオレンジ色に照らされた雲'),
  photo(2, '影の中に並べた、染めのスウェット、パーカー、Tシャツ、靴下'),
  photo(3, '日の差すタイル張りの通路と、奥に並ぶ自動販売機'),
  photo(4, '黄色い壁の家と、実をつけた柑橘の木'),
  photo(5, '石垣に広げた、オレンジと紫の渦巻き模様の染めTシャツ'),
  photo(6, '石垣に広げた、紺の渦巻き模様の中央にオレンジを置いた染めTシャツ'),
  photo(7, '高架下の柱に掛けた、白地に茶色のまだら模様の長袖Tシャツ'),
  photo(8, '高架下の柱に掛けた、水色と薄紫の染めの長袖Tシャツ'),
  photo(9, '高架下の太い配管の奥に掛けた、紺色の染めTシャツと土手'),
  photo(10, '高架下の柱に掛けた、オレンジと紫の渦巻き模様の染めTシャツ'),
  photo(11, '満開の桜の枝に掛けた、薄紫と青の染めの長袖Tシャツ'),
  photo(12, '桜の木に掛けた、背中に赤い模様を四角くプリントした黒の長袖Tシャツ'),
  photo(13, '草の上に広げた、サーモンピンクに染めたバンダナと靴下'),
]

/** Index of the photo `step` places away, wrapping around at both ends. */
export function neighbourPhoto(index: number, step: number, count: number): number {
  return (((index + step) % count) + count) % count
}
