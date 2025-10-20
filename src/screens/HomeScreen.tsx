import React from 'react';
import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

type HomeNavProp = StackNavigationProp<RootStackParamList, 'Home'>;
type Props = { navigation: HomeNavProp };

const sampleCourses = [
  { id: 1, title: 'Business 101', duration: '4 weeks', price: 100, overview: 'Intro', outcomes: ['x'], schedule: 'Mon' },
  { id: 2, title: 'Marketing', duration: '6 weeks', price: 150, overview: 'Intro', outcomes: ['y'], schedule: 'Wed' },
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={{ padding: 16 }}>
      <Button title="Get a Quote" onPress={() => navigation.navigate('Quote')} />
      <Button title="Discounts" onPress={() => navigation.navigate('Discounts')} />

      <FlatList
        data={sampleCourses}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('CourseDetail', { course: item })
            }
            style={{ padding: 12 }}
          >
            <Text>{item.title}</Text>
            <Text>{item.duration} • ${item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}