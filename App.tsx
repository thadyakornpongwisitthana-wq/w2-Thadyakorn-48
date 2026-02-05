import { StatusBar } from "expo-status-bar";
import { Text, View, FlatList } from "react-native";
import Post from "./components/Post";
import { SafeAreaView } from "react-native-safe-area-context";
import postData from "./post-data.json";
export default function App() {
  return (
    <SafeAreaView style={{ paddingHorizontal: 20, gap: 20, backgroundColor: "#dbdbdb" }}>
      <FlatList
        data={postData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Post
            profile={item.Profile}
            username={item.username}
            caption={item.caption}
            image={item.img}
          />
        )}
        contentContainerStyle={{ gap:10 }}
      />
    </SafeAreaView>
  );
}
