import React from "react";
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
} from "react-native";
import { FONTS } from "../../config/fonts";

export interface TextProps extends RNTextProps {
  variant?:
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "body"
    | "bodyLarge"
    | "bodySmall"
    | "caption"
    | "button";
}

export const Text: React.FC<TextProps> = ({
  variant = "body",
  style,
  children,
  ...props
}) => {
  return (
    <RNText
      style={[styles.default, variant && styles[variant], style]}
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  default: {
    fontFamily: FONTS.regular,
  },
  h1: {
    fontFamily: FONTS.bold,
    fontSize: 32,
    lineHeight: 40,
  },
  h2: {
    fontFamily: FONTS.bold,
    fontSize: 28,
    lineHeight: 36,
  },
  h3: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  h4: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    lineHeight: 28,
  },
  body: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyLarge: {
    fontFamily: FONTS.regular,
    fontSize: 18,
    lineHeight: 28,
  },
  bodySmall: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: FONTS.light,
    fontSize: 12,
    lineHeight: 16,
  },
  button: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 24,
  },
});
