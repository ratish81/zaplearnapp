import { Image, Text, View, Animated, StyleSheet } from "react-native";
import { useEffect, useRef } from "react";

export default function SuccessAlert() {
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spin = () => {
      spinValue.setValue(0);
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => spin());
    };
    spin();
  }, [spinValue]);

  const spinAnimation = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/images/alerts/success.png")}
        style={styles.successImage}
      />
      <Text style={styles.title}>
        Congratulations!
      </Text>
      <Text style={styles.description}>
        Your account is ready to use. You will be redirected to the Home page in
        a few seconds..
      </Text>
      
      <View style={styles.spinnerContainer}>
        <Animated.View
          style={[
            styles.spinner,
            { transform: [{ rotate: spinAnimation }] },
          ]}
        >
          {/* 8 dots in a circle */}
          <View style={[styles.dot, { top: 0, left: '50%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.3 }] }]} />
          <View style={[styles.dot, { top: '18%', left: '82%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.5 }] }]} />
          <View style={[styles.dot, { top: '50%', left: '100%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.7 }] }]} />
          <View style={[styles.dot, { top: '82%', left: '82%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.9 }] }]} />
          <View style={[styles.dot, { top: '100%', left: '50%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 1.0 }] }]} />
          <View style={[styles.dot, { top: '82%', left: '18%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.9 }] }]} />
          <View style={[styles.dot, { top: '50%', left: '0%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.7 }] }]} />
          <View style={[styles.dot, { top: '18%', left: '18%', transform: [{ translateX: -5 }, { translateY: -5 }, { scale: 0.5 }] }]} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 24,
    alignItems: 'center',
    gap: 16,
  },
  successImage: {
    width: 160,
    height: 160,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#3B82F6', // primary color - adjust as needed
  },
  description: {
    color: '#6B7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  spinnerContainer: {
    position: 'relative',
    width: 96,
    height: 96,
  },
  spinner: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  dot: {
    position: 'absolute',
    width: 10,
    height: 10,
    backgroundColor: '#3B82F6',
    borderRadius: 5,
  },
});