import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack initialRouteName="App">
      <Stack.Screen name="App" options={{ headerShown: false }} />
    </Stack>
  );
}
