import { Image } from 'expo-image';
import {Animated, Easing, Platform, StyleSheet, View, Text, ScrollView } from 'react-native';
import { useEffect, useRef } from 'react';



const ITEMS = ['From scalable softwares', 'To digital solutions', 'We help businesses', ' Streamline operations', 'Reduce costs', 'And grow faster'];
const DURATION = 900;
const STAGGER = 900;
  
export default function HomeScreen() {
  const animValues = useRef(
    ITEMS.map(() => ({
      y: new Animated.Value(80),
      opacity: new Animated.Value(0),
    }))
  ).current;

useEffect(() => {
    const createAnimation = () => {
      const animations = ITEMS.map((_, index) => {
        const item = animValues[index];
        return Animated.sequence([
          // Reset values at start of each loop
          Animated.parallel([
            Animated.timing(item.y, { toValue: 80, duration: 0, useNativeDriver: true }),
            Animated.timing(item.opacity, { toValue: 0, duration: 0, useNativeDriver: true }),
          ]),
          // Delay based on index (stagger)
          Animated.delay(index * STAGGER),
          // Enter animation (from y:80 to y:0)
          Animated.parallel([
            Animated.timing(item.y, {
              toValue: 0,
              duration: DURATION,
              useNativeDriver: true,
              easing: Easing.out(Easing.ease),
            }),
            Animated.timing(item.opacity, {
              toValue: 1,
              duration: DURATION,
              useNativeDriver: true,
            }),
          ]),
          // Exit animation (from y:0 to y:-80)
          Animated.parallel([
            Animated.timing(item.y, {
              toValue: -80,
              duration: DURATION,
              useNativeDriver: true,
              easing: Easing.in(Easing.ease),
            }),
            Animated.timing(item.opacity, {
              toValue: 0,
              duration: DURATION,
              useNativeDriver: true,
            }),
          ]),
        ]);
      });
      return Animated.parallel(animations);
    };

    Animated.loop(createAnimation(), { iterations: 20 }).start();
  }, [animValues]);

  return (
  
    <View  style={styles.container}>
       {ITEMS.map((text, index) => (
        <Animated.View
          key={index}
          style={[
            styles.item,
            {
              transform: [{ translateY: animValues[index].y }],
              opacity: animValues[index].opacity,
            },
          ]}
        >
          <Text style={styles.text}>{text}</Text>
        </Animated.View>
      ))}

      
 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fc0909ff',
  },
  
  

   item: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
   },
  
   text: {
    fontSize: 24,
    fontWeight: 'bold',
    
    color: '#ffffff',
   },
   
});
