import { Stat } from "@/components/stat";
import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const skills = [
  "RESTful API Design",
  "GraphQL",
  "gRPC",
  "SQL & Relational Databases",
  "PostgreSQL",
  "NoSQL Databases",
  "Redis & Caching",
  "Database Indexing & Query Optimization",
  "Authentication & Authorization (JWT, OAuth 2.0, RBAC)",
  "Message Brokers (Kafka, RabbitMQ)",
  "Microservices Architecture",
  "Event-Driven Architecture",
  "Docker & Containerization",
  "Kubernetes",
  "CI/CD Pipelines",
  "Automated Testing (Unit, Integration, E2E)",
  "Observability (Logging, Metrics, Distributed Tracing)",
  "System Design & Scalability",
  "Security Best Practices (OWASP, Rate Limiting, Encryption)",
  "WebSockets & Real-Time Communication",
  "ORM & Database Migrations",
  "Serverless Architecture",
  "Git & Version Control",
  "Linux & CLI Administration",
];

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Image
          source="https://api.dicebear.com/9.x/avataaars/svg?seed=alice"
          style={styles.avatar}
          contentFit="cover"
        />
        <View style={styles.profileSummary}>
          <Text style={[styles.name, styles.bold]}>Sanjaa</Text>
          <Text style={styles.bio}>
            I build <Text style={styles.bold}>APIs</Text> with FastAPI. Making
            the bio too long
          </Text>
        </View>
      </View>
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
      <View>
        {skills.map((skill) => (
          <Text style={styles.skill} key={skill}>
            {skill}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "white",
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  profileSummary: { flex: 1 },
  name: { fontSize: 24 },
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
  skill: {
    fontSize: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#666",
  },
});
