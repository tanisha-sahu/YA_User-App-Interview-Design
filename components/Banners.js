import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";

const { width } = Dimensions.get("window");

export const OngoingChatBanner = () => (
  <View style={styles.ongoingWrapper}>
    <View style={styles.bg}>
      <Svg width={width - 32} height={61} viewBox="0 0 343 61">
        <Defs>
          <LinearGradient id="grad" x1="1" y1="0" x2="0" y2="0">
            <Stop offset="0" stopColor="#910BFE" />
            <Stop offset="1" stopColor="#32033F" />
          </LinearGradient>
        </Defs>
        <Path d="M0 10C0 4.477 4.477 0 10 0H333C338.523 0 343 4.477 343 10V61H0V10Z" fill="url(#grad)" />
      </Svg>
    </View>

    <View style={styles.content}>
      <View>
        <Text style={styles.ongoingText}>Ongoing chat with</Text>
        <View style={styles.row}>
          <Image
            source={{
              uri: "https://api.builder.io/api/v1/image/assets/TEMP/3f748665ae4e09ec672bd50431501ec10c4b069d?width=38",
            }}
            style={styles.avatar}
          />
          <Text style={styles.punditName}>Girinath</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.resumeBtn}>
        <Text style={styles.resumeText}>Resume Chat</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export const AstroGPTBanner = () => (
  <View style={styles.gptWrapper}>
    <Image
      source={{
        uri: "https://api.builder.io/api/v1/image/assets/TEMP/c2929286530dea5c409ceedb72391bfee4dbd064?width=944",
      }}
      style={styles.gptBg}
    />
    <View style={styles.gptContent}>
      <Text style={styles.gptTitle}>Explore your stars with Astro GPT!</Text>
      <TouchableOpacity style={styles.startBtn}>
        <Text style={styles.startText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  ongoingWrapper: {
    marginHorizontal: 16,
    marginVertical: 20,
    height: 61,
    position: "relative",
  },
  bg: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: "center",
  },
  ongoingText: {
    color: "#FFF",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  avatar: {
    width: 19,
    height: 19,
    borderRadius: 10,
    marginRight: 8,
  },
  punditName: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "600",
  },
  resumeBtn: {
    borderWidth: 1,
    borderColor: "#FFF",
    borderRadius: 5,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  resumeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },

  gptWrapper: {
    marginHorizontal: 16,
    height: 120,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 20,
  },
  gptBg: {
    width: "100%",
    height: "100%",
  },
  gptContent: {
    position: "absolute",
    right: 20,
    top: 20,
    width: 160,
  },
  gptTitle: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 12,
  },
  startBtn: {
    backgroundColor: "#FFF",
    borderRadius: 4,
    width: 100,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  startText: {
    color: "#3C0A36",
    fontSize: 10,
    fontWeight: "700",
  },
});


