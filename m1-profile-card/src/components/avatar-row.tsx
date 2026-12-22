import { Avatar } from "@/components/avatar";
import { ScrollView, View } from "react-native";
import { SectionTitle } from "./section-title";

type AvatarProps = { title?: string; seeds: string[] };

export function AvatarRows({ title, seeds }: AvatarProps) {
  return (
    <View>
      {title != null && <SectionTitle title={title} />}
      <ScrollView horizontal contentContainerStyle={{ gap: 8 }}>
        {seeds.map((seed) => (
          <Avatar
            uri={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}`}
            size={60}
            key={seed}
          />
        ))}
      </ScrollView>
    </View>
  );
}
