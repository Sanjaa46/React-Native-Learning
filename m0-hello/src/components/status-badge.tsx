import { View, Text } from "react-native";

export type Status = "online" | "offline" | "away";
const colors: Record<Status, string> = {
  online: "green",
  away: "gray",
  offline: "red",
};

type StatusBadgeProps = {
  status: Status;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <View>
      <Text style={{ color: colors[status] }}>{status}</Text>
    </View>
  );
}
