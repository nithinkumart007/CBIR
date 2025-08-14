import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, ActivityIndicator } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

function Loading() {
  const router = useRouter();
  const { uploaded_image, similar_images } = useLocalSearchParams(); // Get API response data

  useEffect(() => {
    if (uploaded_image && similar_images) {
      setTimeout(() => {
        router.replace({
          pathname: "/(tabs)/explore",
          params: { uploaded_image, similar_images }, // Pass data to Explore tab
        });
      }, 3000); // Simulate loading for 3 seconds
    }
  }, [uploaded_image, similar_images]);

  return (
    <View style={styles.container}>
      <View style={styles.textb}>
        <Text style={styles.title}>Please Hold On ...</Text>
        <Text style={styles.subtitle}>We are fetching your matchings.</Text>
      </View>
      <Image
        source={require("../../assets/images/ttfinal.gif")}
        style={styles.image}
        resizeMode="contain"
      />
      <ActivityIndicator size="large" color="#0000ff" style={styles.spinner} />
    </View>
  );
}

export default Loading;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    height: "100%",
    paddingTop: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  textb: {
    paddingLeft: 20,
  },
  title: {
    fontFamily: "outfit-medium",
    fontSize: 26,
    fontWeight: "bold",
  },
  subtitle: {
    fontFamily: "outfit",
    fontSize: 17,
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 300,
  },
  spinner: {
    marginTop: 20,
  },
});
