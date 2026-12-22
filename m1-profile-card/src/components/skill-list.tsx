import { Card } from "@/components/card";
import { StyleSheet, Text } from "react-native";

type SkillProps = { skills: string[] };

export function SkillList({ skills }: SkillProps) {
  return (
    <Card>
      {skills.map((skill) => (
        <Text style={styles.skill} key={skill}>
          {skill}
        </Text>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  skill: {
    fontSize: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#666",
  },
});
