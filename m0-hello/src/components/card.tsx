import { View } from "react-native";
import type { ReactNode } from "react";

type CardProps = { children: ReactNode };

export function Card({ children }: CardProps) {
  return (
    <View style={{ padding: 12, borderWidth: 2, borderColor: "black" }}>
      {children}
    </View>
  );
}
