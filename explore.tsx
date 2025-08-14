import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

function Explore() {
  const params = useLocalSearchParams();

  let uploadedImage: string | null = null;
  let similarImages: string[] = [];

  try {
    uploadedImage = params.uploaded_image
      ? `data:image/png;base64,${params.uploaded_image}`
      : null;

    similarImages = params.similar_images
      ? JSON.parse(params.similar_images).map((img: string) => `data:image/png;base64,${img}`)
      : [];
  } catch (error) {
    console.error("Error parsing image data:", error);
  }

  useEffect(() => {
    console.log("Received Uploaded Image:", uploadedImage?.substring(0, 100)); // Log first 100 chars
    console.log("Received Similar Images:", similarImages.length);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Uploaded Image</Text>
      {uploadedImage ? (
        <Image source={{ uri: uploadedImage }} style={styles.uploadedImage} />
      ) : (
        <Text>No image uploaded.</Text>
      )}

      <Text style={styles.title}>Similar Matches</Text>
      <View style={styles.imagesContainer}>
        {similarImages.length > 0 ? (
          similarImages.map((img, index) => (
            <Image key={index} source={{ uri: img }} style={styles.similarImage} />
          ))
        ) : (
          <Text>No matches found.</Text>
        )}
      </View>
    </ScrollView>
  );
}

export default Explore;


const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },
  uploadedImage: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  imagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  similarImage: {
    width: 260,
    height: 260,
    margin: 5,
    filter:'invert(1)'
    
  },
});
