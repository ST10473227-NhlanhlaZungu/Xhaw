import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

type CourseDetailRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;
type Props = { route: CourseDetailRouteProp };

export default function CourseDetailScreen({ route }: Props) {
  const { course } = route.params;
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{course.title}</Text>
      <Text>{course.duration} • ${course.price}</Text>
      <Text style={{ marginTop: 12 }}>{course.overview}</Text>
      {course.outcomes?.map((o, i) => (
        <Text key={i}>• {o}</Text>
      ))}
      <Text style={{ marginTop: 12, fontStyle: 'italic' }}>Schedule: {course.schedule}</Text>
    </ScrollView>
  );
}