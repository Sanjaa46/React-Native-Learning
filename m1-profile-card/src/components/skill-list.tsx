import { Card } from "@/components/card";
import { StyleSheet, Text, View } from "react-native";
import { SectionTitle } from "./section-title";

type SkillProps = { title?: string; skills: string[] };

export function SkillList({ title, skills }: SkillProps) {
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
  },
  skill: {
    fontSize: 12,
    margin: 5,
    padding: 2,
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 10,
  },
});
