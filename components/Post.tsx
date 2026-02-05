import { Text, View, Image, TouchableOpacity } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";

type PostProps = {
  profile: string;
  username: string;
  caption: string;
  image?: string;
};

export default function Post({ username, caption, image, profile }: PostProps) {
  const [like, setLike] = useState(0);

  return (
    <View
      style={{
        backgroundColor: "#f0f0f0",
        padding: 15,
        borderRadius: 8,
        borderColor: "#000",
        borderWidth: 1,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
        {profile && (
          <Image
            source={{ uri: profile }}
            style={{
              width: 50,
              height: 50,
              borderRadius: 50,
              marginVertical: 10,
            }}
          />
        )}
        <Text style={{ fontSize: 18, fontWeight: "600" }}>{username}</Text>
      </View>
      <Text>{caption}</Text>
      {image && (
        <Image
          source={{ uri: image }}
          style={{
            width: "100%",
            height: 400,
            borderRadius: 10,
            marginVertical: 10,
          }}
        />
      )}
      <View style={{flexDirection: "row", gap:10}}>
        <TouchableOpacity onPress={() => setLike(like + 1)}>
          <FontAwesome6 name="heart" size={20} color="red" />
        </TouchableOpacity>
        <Text>{like}</Text>
        <FontAwesome6 name="comment" size={20} />
        <FontAwesome6 name="paper-plane" size={17} />
      </View>
    </View>
  );
}
