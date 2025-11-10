import { StyleSheet, Text, View,Button } from 'react-native'
import React from 'react'

import AboutScreen from './AboutScreen' 

const HomeScreen = ({navigation}) => {
  return ( 
    <View>
      <Text>HomeScreen</Text>
      <Button title="Go to About Page" onPress={()=> navigation.navigate('About')}/>
    </View>
  )
}

export default HomeScreen 

const styles = StyleSheet.create({})  