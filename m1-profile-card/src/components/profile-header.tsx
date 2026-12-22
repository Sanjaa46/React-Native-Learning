import { Card } from "@/components/card";
import { Image } from "expo-image";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type ProfileHeaderProps = {
  name: string;
  avatarUrl: string;
  children: ReactNode;
};

export function ProfileHeader({
  name,
  avatarUrl,
  children,
}: ProfileHeaderProps) {
  return (
    <Card style={styles.header}>
      <Image source={avatarUrl} style={styles.avatar} contentFit="cover" />
      <View style={styles.profileSummary}>
        <Text style={styles.name}>{name}</Text>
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
  name: { fontSize: 24, fontWeight: "bold" },
  bio: { color: "#666" },
  avatar: {
    height: 100,
    width: 100,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 50,
  },
});
