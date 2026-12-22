import { Avatar } from "@/components/avatar";
import { SectionTitle } from "@/components/section-title";
import { ScrollView, View } from "react-native";

type AvatarRowProps = { title?: string; seeds: string[] };

export function AvatarRow({ title, seeds }: AvatarRowProps) {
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
