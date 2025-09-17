import { FlatList, StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';


export default function TabOneScreen() {
  const lorem = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae facere exercitationem, possimus facilis quam similique unde perspiciatis reiciendis omnis culpa sed harum accusantium asperiores, tenetur voluptate consequuntur iure qui expedita!'
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <FlatList data={[lorem, lorem, lorem, lorem ]} renderItem={({item}) => <Text style={styles.title}>{item}</Text>}>

      </FlatList>
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
