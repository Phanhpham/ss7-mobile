import { ScrollView, Text } from "react-native";
import B1 from "./B1";
import B2 from "./B2";
import B3 from "./B3";
import B4 from "./B4";
import B5 from "./B5";
import B6 from "./B6";
import B7 from "./B7";
import B8 from "./B8";

export default function RootLayout() {
  return (
    <ScrollView>
      <Text>B1</Text>
      <B1 />
      <Text>B2</Text>
      <B2 />
      <Text>B3</Text>
      <B3 />
      <Text>B4</Text>
      <B4 />
      <Text>B5</Text>
      <B5 />
      <Text>B6</Text>
      <B6 />
      <Text>B7</Text>
      <B7 />
      <Text>B8</Text>
      <B8 />
    </ScrollView>
  );
}