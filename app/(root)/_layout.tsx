import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";

export default function RootLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  // ✅ Signed-in users should go to the app, not the auth screens
  if (!isSignedIn) return <Redirect href="/sign-in" />;

  return <Slot />;
}
