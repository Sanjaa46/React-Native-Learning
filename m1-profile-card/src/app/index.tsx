import { ScrollView } from "react-native";
import { Image } from "expo-image";
import { Text, View } from "react-native";

export default function Index() {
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
    "Linux & CLI Administration"
  ];
  return (
    <ScrollView>
      <Image
        source={`https://api.dicebear.com/9.x/avataaars/svg?seed=alice`}
        style={{ height: 100, width: 100 }}
        contentFit="cover"
      />
      <Text>Sanjaa</Text>
      <Text>
        I build <Text style={{ fontWeight: "bold" }}>APIs</Text> with FastAPI
      </Text>
      {/* Avatars */}
      <ScrollView horizontal>
        {skills.map((seed) => (
          <Image
            source={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}`}
            style={{ height: 100, width: 100 }}
            contentFit="cover"
          />
        ))}
      </ScrollView>
      {/* Skills */}
      <View>
        {skills.map((skill) => (
          <Text style={{ fontSize: 20 }}>
            {skill}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}
