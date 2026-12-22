import { AvatarRows } from "@/components/avatar-row";
import { ProfileHeader } from "@/components/profile-header";
import { SkillList } from "@/components/skill-list";
import { Stat } from "@/components/stat";
import { seeds } from "@/constants/seeds";
import { skills } from "@/constants/skills";
import { Stack } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: "Profile" }} />
      <ProfileHeader
        name="Sanjaa"
        avatarUrl="https://api.dicebear.com/9.x/avataaars/svg?seed=sed"
      >
        <Text style={styles.bio}>
          I build <Text style={{ fontWeight: "bold" }}>APIs</Text> with FastAPI.
          Making the bio too long
        </Text>
      </ProfileHeader>
      {/* Stats */}
      <View style={styles.stats}>
        <Stat value="120" label="Posts" style={{ flex: 1 }} />
        <Stat value="1k" label="Followers" style={{ flex: 2 }} />
        <Stat value="12" label="Following" style={{ flex: 1 }} />
      </View>
      {/* Avatars */}
      <AvatarRows title="Firends" seeds={seeds} />
      {/* Skills */}
      <SkillList title="Skills" skills={skills} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bio: { color: "#666" },
  stats: { flexDirection: "row" },
  content: { padding: 20, backgroundColor: "#f2f2f2", gap: 16 },
});
