import { StyleSheet, Text, View,Button } from 'react-native'
import React from 'react'


const AboutScreen = ({navigation}) => { 
  return (
    <View>
      <Text>AboutScreen</Text>
      <Button title='Go to Profile Page' onPress={()=> navigation.navigate('Profile')}></Button>
    </View>
  )
}
 
export default AboutScreen  

const styles = StyleSheet.create({})    