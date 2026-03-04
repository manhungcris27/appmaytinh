import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const getButtonColor = (num: string, dark: boolean) => {
  if (num === "C") return "#d9534f";
  if (num === "=") return "#5cb85c";
  if (num === "🌙" || num === "☀️") return "#6f42c1";
  if (num === "H") return "#17a2b8";
  if (["+", "-", "x", "/"].includes(num)) return "#f0ad4e";
  return dark ? "#555" : "#999";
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
  const [darkMode, setDarkMode] = useState(true);
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const numbers = [
    ["1", "2", "3", "+"],
    ["4", "5", "6", "-"],
    ["7", "8", "9", "x"],
    ["C", "0", ".", "/"],
    ["🌙", "H", "="], // cùng hàng với =
  ];

  const bgColor = darkMode ? "#111" : "#f2f2f2";
  const textColor = darkMode ? "white" : "black";
  const displayBg = darkMode ? "#222" : "#ddd";

  return (
    <View
      style={{ flex: 1, padding: 20, marginTop: 10, backgroundColor: bgColor }}
    >
      {/* HEADER */}
      <View style={{ flexDirection: "row", marginBottom: 20 }}>
        <Image
          source={require("./logo.png")}
          style={{ width: 70, height: 70, marginRight: 10 }}
        />
        <Text
          style={{
            fontSize: 28,
            color: "green",
            marginTop: 20,
            fontWeight: "bold",
          }}
        >
          OLDCACULATOR
        </Text>
      </View>

      {/* DISPLAY */}
      <View
        style={{
          height: 140,
          backgroundColor: displayBg,
          borderRadius: 10,
          padding: 10,
          justifyContent: "center",
          marginBottom: 10,
        }}
      >
        <Text
          numberOfLines={2}
          style={{ color: textColor, fontSize: 24, textAlign: "right" }}
        >
          {display}
        </Text>

        <Text
          numberOfLines={2}
          style={{
            color: darkMode ? "yellow" : "blue",
            fontSize: 34,
            textAlign: "right",
            fontWeight: "bold",
          }}
        >
          {result}
        </Text>
      </View>

      {/* HISTORY hoặc ẢNH TẾT */}
      {/* HISTORY hoặc ẢNH TẾT */}
      {showHistory ? (
        <View
          style={{
            height: 130, // cố định giống ảnh
            backgroundColor: displayBg,
            marginBottom: 10,
            borderRadius: 10,
            padding: 5,
          }}
        >
          <ScrollView showsVerticalScrollIndicator={true}>
            {history.length === 0 ? (
              <Text style={{ color: textColor, textAlign: "center" }}>
                Chưa có lịch sử
              </Text>
            ) : (
              history.map((item, index) => (
                <Text
                  key={index}
                  style={{ color: textColor, textAlign: "right" }}
                >
                  {item}
                </Text>
              ))
            )}
          </ScrollView>
        </View>
      ) : (
        <Image
          source={require("./tet2026.png")}
          style={{
            width: "100%",
            height: 130, // giữ cùng chiều cao
            marginBottom: 10,
            borderRadius: 10,
            resizeMode: "cover",
          }}
        />
      )}

      {/* BUTTONS */}
      {numbers.map((row, i) => (
        <View
          key={i}
          style={{ flexDirection: "row", justifyContent: "center" }}
        >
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
                  if (calc !== "Error" && display !== "") {
                    setHistory((prev) => [...prev, `${display} = ${calc}`]);
                  }
                } else if (num === "🌙") {
                  setDarkMode(!darkMode);
                } else if (num === "H") {
                  setShowHistory(!showHistory);
                } else {
                  setDisplay((prev) => prev + num);
                }
              }}
              style={{
                width: num === "=" ? 150 : 90,
                height: 65,
                margin: 5,
                backgroundColor: getButtonColor(
                  num === "🌙" ? (darkMode ? "☀️" : "🌙") : num,
                  darkMode,
                ),
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 10,
              }}
            >
              <Text style={{ fontSize: 26, color: "white" }}>
                {num === "🌙" ? (darkMode ? "☀️" : "🌙") : num}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}
