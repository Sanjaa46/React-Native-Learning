import { Text } from "react-native"

type GreetingProps = { name: string, age: number };

export function Greeting({ name, age }: GreetingProps) {
    return <Text>Hello {name}, your age is: {age}</Text>;
}