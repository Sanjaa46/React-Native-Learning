import { Text } from "react-native";

type GreetingProps = { name: string; age: number; emoji?: string };

export function Greeting({ name, age, emoji = "👋" }: GreetingProps) {
  return (
    <Text>
      Hello {name}, your age is: {age} {emoji}
    </Text>
  );
}
