import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const getButtonColor = (num: string) => {
  if (num === "C") return "#d9534f";
  if (num === "=") return "#5cb85c";
  if (["+", "-", "x", "/"].includes(num)) return "#f0ad4e";
  return "#555";
};

export function calculateExpression(expression: string): string {
  try {
    const sanitizedExpression = expression
      .replace(/x/g, "*")
      .replace(/÷/g, "/");

    const result = eval(sanitizedExpression);

    return parseFloat(result.toFixed(10)).toString();
  } catch {
    return "Error";
  }
}

export default function App() {
  const [display, setDisplay] = useState("");
  const [result, setResult] = useState("0");

  const numbers = [
    ["1", "2", "3", "+"],
    ["4", "5", "6", "-"],
    ["7", "8", "9", "x"],
    ["C", "0", ".", "/"],
    ["="],
  ];

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 10,
        backgroundColor: "#1264",
      }}
    >
      {/* HEADER */}
      <View style={{ flexDirection: "row", marginBottom: 20 }}>
        <Image
          source={require("./logo.png")}
          style={{ width: 70, height: 70, marginRight: 10 }}
        />
        <Text
          style={{
            fontSize: 30,
            color: "yellow",
            marginTop: 20,
            fontWeight: "bold",
          }}
        >
          OlDCACULATOR
        </Text>
      </View>

      {/* DISPLAY */}
      <View
        style={{
          height: 160,
          backgroundColor: "#222",
          borderRadius: 10,
          padding: 10,
          justifyContent: "center",
          marginBottom: 10,
        }}
      >
        <Text
          numberOfLines={2}
          style={{ color: "white", fontSize: 28, textAlign: "right" }}
        >
          {display}
        </Text>

        <Text
          numberOfLines={2}
          style={{
            color: "yellow",
            fontSize: 36,
            textAlign: "right",
            fontWeight: "bold",
          }}
        >
          {result}
        </Text>
      </View>
      <Image
        source={require("./tet2026.png")}
        style={{
          width: "120%",
          height: 130,
          marginLeft: -20,
          marginRight: 50,
          marginBottom: 10,
          resizeMode: "cover",
        }}
      />

      {/* BUTTONS */}
      {numbers.map((row, i) => (
        <View key={i} style={{ flexDirection: "row" }}>
          {row.map((num) => (
            <TouchableOpacity
              key={num}
              onPress={() => {
                if (num === "C") {
                  setDisplay("");
                  setResult("0");
                } else if (num === "=") {
                  const calc = calculateExpression(display);
                  setResult(calc);
                } else {
                  setDisplay((prev) => prev + num);
                }
              }}
              style={{
                width: num === "=" ? 352 : 78, // = rộng bằng 4 nút
                height: 70,
                margin: 5,
                backgroundColor: getButtonColor(num),
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
              }}
            >
              <Text style={{ fontSize: 30, color: "white" }}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}
