import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {

  fetch(`https://legendary-halibut-wr6xjrj966q2695-3000.app.github.dev/posts`, {
    method: 'GET',
    redirect: 'follow'
  })
  .then(response => response.json())
  .then(result => console.log(result))
  .catch(error => console.log('erro: ', error))

  fetch(`https://legendary-halibut-wr6xjrj966q2695-3000.app.github.dev/comments`, {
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
    backgroundColor: '#b4b4b4',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
