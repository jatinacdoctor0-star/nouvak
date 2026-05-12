import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Colors from '../../constants/Colors';
import { rf } from '../../utils/Responvie';
import { Fonts } from '../../constants/Fonts';
import AppText from '../atoms/AppText';

// Android ke liye LayoutAnimation enable karo
if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const faqData = [
  {
    id: '1',
    question: 'Why is my AC not cooling properly?',
    answer:
      'There could be several reasons your AC is not cooling properly. Common causes include dirty air filters, low refrigerant levels, a malfunctioning compressor, or blocked condenser coils. We recommend getting a professional inspection to diagnose the exact issue.',
  },
  {
    id: '2',
    question: 'How often should I service my AC?',
    answer:
      "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },

  {
    id: '3',
    question: 'What is the ideal AC temperature?',
    answer:
      'The ideal AC temperature for comfort and energy efficiency is between 24°C to 26°C (75°F to 78°F). Setting your AC to this range helps maintain a comfortable environment while keeping electricity bills in check.',
  },
];

// Single Accordion Item Component
const AccordionItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const animatedRotation = useRef(new Animated.Value(0)).current;
  const animatedOpacity = useRef(new Animated.Value(0)).current;

  const toggleAccordion = () => {
    const toValue = isOpen ? 0 : 1;

    Animated.parallel([
      Animated.spring(animatedHeight, {
        toValue,
        useNativeDriver: false,
        tension: 60,
        friction: 10,
      }),
      Animated.timing(animatedRotation, {
        toValue,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(animatedOpacity, {
        toValue,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();

    setIsOpen(!isOpen);
  };

  // Height interpolation - 0 to auto height ka approximation
  const maxHeight = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200], // Max expected content height
  });

  // Chevron rotation animation
  const rotateChevron = animatedRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.accordionContainer}>
      {/* Header / Question Row */}
      <TouchableOpacity
        style={styles.header}
        onPress={toggleAccordion}
        activeOpacity={0.7}
      >
        <AppText style={styles.questionText} Title={item.question} />

        {/* Animated Chevron */}
        <Animated.View style={{ transform: [{ rotate: rotateChevron }] }}>
          <ChevronIcon />
        </Animated.View>
      </TouchableOpacity>

      {/* Animated Content */}
      <Animated.View
        style={[styles.contentWrapper, { maxHeight, opacity: animatedOpacity }]}
      >
        {/* Divider Line */}
        <View style={styles.divider} />

        {/* Answer Text */}
        <AppText style={styles.answerText} Title={item.answer} />
      </Animated.View>
    </View>
  );
};

// Simple Chevron SVG using View
const ChevronIcon = () => (
  <View style={styles.chevronWrapper}>
    <View style={[styles.chevronLine, styles.chevronLeft]} />
    <View style={[styles.chevronLine, styles.chevronRight]} />
  </View>
);

// Main App Component
const AccordionList = () => {
  return (
    <View style={{ marginTop: 10 }}>
      {faqData.map(item => (
        <AccordionItem key={item.id} item={item} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 20,
    letterSpacing: -0.5,
  },

  // Accordion Container
  accordionContainer: {
    backgroundColor: Colors?.white,
    borderRadius: 16,
    marginBottom: 8,
    overflow: 'hidden',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    // Elevation for Android
    elevation: 2,
  },

  // Header Row
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    // minHeight: 64,
  },
  questionText: {
    flex: 1,
    fontSize: rf(12),
    // fontWeight: '600',
    fontFamily: Fonts?.Jakarta600,
    color: Colors?.text,
    letterSpacing: -0.2,
    lineHeight: 22,
    paddingRight: 12,
  },

  // Chevron Icon
  chevronWrapper: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevronLine: {
    position: 'absolute',
    width: 10,
    height: 2,
    backgroundColor: '#8E8E93',
    borderRadius: 2,
  },
  chevronLeft: {
    transform: [{ rotate: '45deg' }, { translateX: -3.5 }],
  },
  chevronRight: {
    transform: [{ rotate: '-45deg' }, { translateX: 3.5 }],
  },

  // Content / Answer Area
  contentWrapper: {
    overflow: 'hidden',
    paddingHorizontal: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginBottom: 16,
  },
  answerText: {
    fontSize: 15,
    color: '#8E8E93',
    lineHeight: 22,
    paddingBottom: 20,
    fontWeight: '400',
  },
});

export default AccordionList;
