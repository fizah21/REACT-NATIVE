import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        What time would you{'\n'}like to meditate?
      </Text>

      <Text style={styles.subheading}>
        Any time you can choose but we recommend
        {'\n'}first thing in the morning
      </Text>

      <View style={styles.time}>
        <Text style={styles.number}>10</Text>
        <Text style={styles.number}>29</Text>
        <Text style={styles.number}>AM</Text>
      </View>

      <View style={styles.time}>
        <Text style={styles.selected}>11</Text>
        <Text style={styles.selected}>30</Text>
        <Text style={styles.selected}>PM</Text>
      </View>

      <View style={styles.time}>
        <Text style={styles.number}>12</Text>
        <Text style={styles.number}>31</Text>
        <Text style={styles.number}>PM</Text>
      </View>

      <Text style={styles.heading}>
        Which day would you{'\n'}like to meditate?
      </Text>

      <Text style={styles.subheading}>
        Everyday is best but we recommend starting
        {'\n'}at least 3 days
      </Text>

      <View style={styles.days}>
        {['SU', 'M', 'T', 'W', 'TH', 'F', 'S'].map(day => (
          <View style={styles.circle} key={day}>
            <Text style={styles.dayText}>{day}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>SAVE</Text>
      </TouchableOpacity>

      <Text style={styles.noThanks}>NO THANKS</Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 25,
    justifyContent: 'center',
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: 'black',
  },

  subheading: {
    color: 'gray',
    fontSize: 12,
    marginTop: 10,
  },

  time: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },

  number: {
    color: 'gray',
    fontSize: 18,
  },

  selected: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },

  days: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
  },

  circle: {
    backgroundColor: '#171923',
    width: 38,
    height: 38,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dayText: {
    color: 'white',
    fontSize: 11,
  },

  button: {
    backgroundColor: '#5279E5',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  noThanks: {
    textAlign: 'center',
    marginTop: 25,
    fontWeight: 'bold',
  },

});