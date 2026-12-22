import { Image } from "expo-image";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "./card";

type ProfileHeaderProp = {
  name: string;
  avatarUrl: string;
  children: ReactNode;
};

export function ProfileHeader({
  name,
  avatarUrl,
  children,
}: ProfileHeaderProp) {
  return (
    <Card style={styles.header}>
      <Image source={avatarUrl} style={styles.avatar} contentFit="cover" />
      <View style={styles.profileSummary}>
        <Text style={[styles.name, styles.bold]}>{name}</Text>
        {children}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  profileSummary: { flex: 1 },
  name: { fontSize: 24 },
  bio: { color: "#666" },
  bold: { fontWeight: "bold" },
  avatar: {
    height: 100,
    width: 100,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 50,
  },
});
