import { Pressable, StyleSheet, Text, View,SafeAreaView, Alert} from 'react-native'
import React from 'react'
import { TextInput } from 'react-native'

const App = () => {
  
  return(
    <SafeAreaView style={styles.container}>
    
      <View style={styles.parent}>
          <Text style={styles.log}>Login</Text>
      <TextInput style={styles.text1} placeholder='Enter your Email' />
      <TextInput style={styles.text2} placeholder='Enter your Password'/>
      <Pressable onPress={()=>{Alert.alert("Login now ")}} style={styles.btn1}><Text style={{color:"white"}}>Login</Text></Pressable>
      </View>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
container:{
flex:1,
backgroundColor:"black",
display:'flex',
justifyContent:"center",
alignItems:'center'
},
parent:{
  borderWidth:2,
  height:300,
  width:300,
  borderColor:'black',
   backgroundColor:"white",
   display:'flex',
   flexDirection:'col',
   justifyContent:"center",
   alignItems:'center',
   gap:20
},
text1:{
  borderWidth:2,
    height:35,
  width:200,
  borderRadius:'5px'
},
text2:{
  borderWidth:2,
  height:35,
  width:200,
  borderRadius:'5px'
},
btn1:{
  borderWidth:2,
  height:35,
  width:100,
  fontWeight:'bold',
  borderRadius:'10px',
  alignItems:'center',
  paddingTop:5,
  backgroundColor:'#112233',
  
},
log:{
  color:"black"
}


})