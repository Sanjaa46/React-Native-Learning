import { Card } from "@/components/card";
import { SectionTitle } from "@/components/section-title";
import { StyleSheet, Text, View } from "react-native";

type SkillListProps = { title?: string; skills: string[] };

export function SkillList({ title, skills }: SkillListProps) {
  return (
    <View>
      {title != null && <SectionTitle title={title} />}
      <Card style={styles.container}>
        {skills.map((skill) => (
          <Text style={styles.skill} key={skill}>
            {skill}
          </Text>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  skill: {
    fontSize: 12,
    padding: 2,
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 10,
  },
});
