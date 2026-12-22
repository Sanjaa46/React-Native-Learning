import { ProfileHeader } from "@/components/profile-header";
import { SkillList } from "@/components/skill-list";
import { Stat } from "@/components/stat";
import { skills } from "@/constants/skills";
import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ProfileHeader
        name="Sanjaa"
        avatarUrl="https://api.dicebear.com/9.x/avataaars/svg?seed=sed"
      >
        <Text style={styles.bio}>
          I build <Text style={styles.bold}>APIs</Text> with FastAPI. Making the
          bio too long
        </Text>
      </ProfileHeader>
      {/* Stats */}
      <View style={styles.stats}>
        <Stat value="120" label="Posts" style={{ flex: 1 }} />
        <Stat value="1k" label="Followers" style={{ flex: 2 }} />
        <Stat value="12" label="Following" style={{ flex: 1 }} />
      </View>
      {/* Avatars */}
      <ScrollView horizontal contentContainerStyle={{ gap: 8 }}>
        {skills.slice(0, 5).map((seed) => (
          <Image
            source={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}`}
            style={styles.avatar}
            key={seed}
            contentFit="cover"
          />
        ))}
      </ScrollView>
      {/* Skills */}
      <SkillList skills={skills} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bio: { color: "#666" },
  stats: { flexDirection: "row" },
  content: { padding: 20, backgroundColor: "#f2f2f2", gap: 16 },
  bold: { fontWeight: "bold" },
  avatar: {
    height: 100,
    width: 100,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 50,
  },
});
