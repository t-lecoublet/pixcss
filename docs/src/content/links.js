/*
 * Addresses used by several pages. The repository is the one the "GitHub"
 * links of the site point to; the font files are in its fonts/ folder.
 */
export const repo = 'https://github.com/t-lecoublet/PIXCSS';

export const fontsFolder = `${repo}/tree/main/fonts`;

/** Direct download of one file of the fonts/ folder. */
export const fontFile = (name) => `${repo}/raw/main/fonts/${name}`;
