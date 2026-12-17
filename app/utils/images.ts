// The home page images come in two widths, written by hand: name.webp and name-720.webp.
export const homeSrcset = (src: string, width: number) => `${src.replace('.webp', '-720.webp')} 720w, ${src} ${width}w`
