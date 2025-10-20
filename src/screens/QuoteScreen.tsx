import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

const QuoteScreen: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);

  const courses = [
    { id: 1, name: 'First Aid (6 months)', price: 1500 },
    { id: 2, name: 'Sewing (6 months)', price: 1500 },
    { id: 3, name: 'Landscaping (6 months)', price: 1500 },
    { id: 4, name: 'Life Skills (6 months)', price: 1500 },
    { id: 5, name: 'Child Minding (6 weeks)', price: 750 },
    { id: 6, name: 'Cooking (6 weeks)', price: 750 },
  ];

  const toggleCourseSelection = (courseId: number) => {
    setSelectedCourses(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const calculateDiscount = (courseCount: number): number => {
    if (courseCount >= 4) return 0.15;
    if (courseCount === 3) return 0.10;
    if (courseCount === 2) return 0.05;
    return 0;
  };

  const calculateQuote = () => {
    if (!fullName || !email) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const subtotal = selectedCourses.reduce((total, courseId) => {
      const course = courses.find(c => c.id === courseId);
      return total + (course?.price || 0);
    }, 0);

    const discountRate = calculateDiscount(selectedCourses.length);
    const discount = subtotal * discountRate;
    const vat = (subtotal - discount) * 0.15;
    const total = subtotal - discount + vat;

    Alert.alert(
      'Your Quote',
      `Subtotal: R${subtotal.toFixed(2)}
Discount (${(discountRate * 100).toFixed(0)}%): -R${discount.toFixed(2)}
VAT (15%): R${vat.toFixed(2)}

Total: R${total.toFixed(2)}

We'll contact you at ${email} to confirm your enrollment.`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Get a Quote</Text>
        <Text style={styles.headerSubtitle}>
          Fill in your details and select courses for a personalized quote
        </Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.textInput}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter your full name"
        />

        <Text style={styles.label}>Email *</Text>
        <TextInput
          style={styles.textInput}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Select Courses</Text>
        <View style={styles.coursesContainer}>
          {courses.map(course => (
            <TouchableOpacity
              key={course.id}
              style={[
                styles.courseOption,
                selectedCourses.includes(course.id) && styles.courseOptionSelected
              ]}
              onPress={() => toggleCourseSelection(course.id)}
            >
              <Text style={[
                styles.courseOptionText,
                selectedCourses.includes(course.id) && styles.courseOptionTextSelected
              ]}>
                {course.name} - R{course.price}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Additional Information</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          value={additionalInfo}
          onChangeText={setAdditionalInfo}
          placeholder="Any special requirements or questions..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <TouchableOpacity 
          style={styles.calculateButton}
          onPress={calculateQuote}
        >
          <Text style={styles.calculateButtonText}>Calculate Quote</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    padding: 20,
    backgroundColor: '#F5F5F5',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0D3B66',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  formSection: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0D3B66',
    marginBottom: 8,
    marginTop: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
  },
  coursesContainer: {
    marginVertical: 8,
  },
  courseOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  courseOptionSelected: {
    borderColor: '#008080',
    backgroundColor: '#F0FFFF',
  },
  courseOptionText: {
    fontSize: 14,
    color: '#666666',
  },
  courseOptionTextSelected: {
    color: '#008080',
    fontWeight: '600',
  },
  calculateButton: {
    backgroundColor: '#FF6600',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default QuoteScreen;