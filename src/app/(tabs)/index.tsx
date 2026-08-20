
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>


        <View style={styles.textContainer}>
          <Text style={styles.title}>Create Qr</Text>



        </View>
      </View>


      <View style={styles.card}>


        <View style={styles.textContainer}>
          <Text style={styles.title}>Scan Qr</Text>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },

  card: {
    marginTop: 20,
    width: 250,
    height: 250,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    // alignContent:'center',

    // Shadow Android
    elevation: 5,

    // Shadow iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  textContainer: {
    marginLeft: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
});