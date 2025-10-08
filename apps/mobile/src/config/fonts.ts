export const FONTS = {
  regular: "Gravity",
  bold: "Gravity-Bold",
  light: "Gravity-Light",
} as const;

export type FontFamily = (typeof FONTS)[keyof typeof FONTS];
