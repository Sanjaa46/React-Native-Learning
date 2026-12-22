import { Avatar } from "@/components/avatar";
import { Card } from "@/components/card";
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
      <Avatar uri={avatarUrl} />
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
});
