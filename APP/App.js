import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {

  fetch(`http://localhost:3000/posts`, {
    method: 'GET',
    redirect: 'follow'
  })
  .then(response => response.json())
  .then(result => console.log(result))
  .catch(error => console.log('erro: ', error))

  fetch(`http://localhost:3000/comments`, {
    method: 'GET',
    redirect: 'follow'
  })
  .then(response => response.json())
  .then(result => console.log(result))
  .catch(error => console.log('erro: ', error))

  return (
    <View style={styles.container}>
      <Text>Hello World!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#616161',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
