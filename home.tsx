import React, { useState } from 'react';
import { SafeAreaView, TouchableOpacity, View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Icon from 'react-native-vector-icons/FontAwesome';

// Main Screen Component
export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.cont}>
          <Text style={styles.welcomeText}>
            Welcome to
          </Text>
          <Text style={styles.titleText}>Fashion Adda</Text>
          <Text style={styles.descriptionText}>
            Scan the image of a product to get more information.
          </Text>
        </View>
        <View style={styles.main}>
          <Image
            source={require('../../assets/images/dhome.webp')}
            style={styles.image}
          />
          <TouchableOpacity style={styles.scannerButton} onPress={() => router.push('/screen/Cameraa')}>
            <Icon name="camera" size={20} color="white" style={styles.icon} />
            <Text style={styles.scannerButtonText}>Open Camera</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.loremText}>
            Find Your Style Instantly! Upload an image to discover similar fashion items, Snap, Search, – Effortless fashion discovery at your fingertips!
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Main App Component
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'ghost',
    paddingTop: 50,
    
    
  },
  cont:{
    margin:0,
    padding:0,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    textAlign: 'left',
    paddingLeft: -40,
    fontSize: 30,
    marginTop: 20,
    color: 'black',
    fontWeight: '200',
  },
  titleText: {
    textAlign: 'left',
    paddingLeft: -10,
    fontSize: 30,
    fontWeight: 'bold',
  },
  descriptionText: {
    fontSize: 19,
    marginTop: 2,
    color: 'gray',
  },
  main: {
    marginTop: 20,
    backgroundColor: 'white',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    width: '100%',
    elevation: 50,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 520,
    objectFit: 'cover',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  scannerButton: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 5,
    margin: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  scannerButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  icon: {
    marginRight: 10,
  },
  loremText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 2,
    color: 'gray',
    paddingHorizontal: 10,
  },
});