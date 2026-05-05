import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";

import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const profile = () => {
  const { signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      console.error("Error SignOut:", error);
    }
  };
  return (
    <SafeAreaView>
      <Text>profile</Text>
      <TouchableOpacity className="bg-blue-600 " onPress={handleSignOut}>
        <Text>SignOut</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default profile;
