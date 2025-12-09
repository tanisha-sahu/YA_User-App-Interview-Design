import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Rect, Defs, LinearGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get("window");

const SectionDivider = ({ title }) => {
  const generateWave = () => {
    let path = `M 0 12`;
    const waveWidth = 20;
    const amplitude = 4; 
    
    for (let i = 0; i < width + 20; i += waveWidth) {
      path += ` Q ${i + waveWidth / 2} ${12 - amplitude} ${i + waveWidth} 12`;
      path += ` T ${i + (waveWidth * 2)} 12`;
      i += waveWidth;
    }
    return path;
  };

  return (
    <View style={styles.container}>
      <Svg width={width} height={24} viewBox={`0 0 ${width} 24`}>
        <Path 
          d={generateWave()}
          stroke="#C084FC"
          strokeWidth="2"
          fill="none"
        />

        <Rect x="0" y="0" width={width} height="24" fill="url(#centerFade)" />

        <Defs>
          <LinearGradient id="centerFade" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="white" stopOpacity="0" />
            <Stop offset="0.35" stopColor="white" stopOpacity="0" />
            <Stop offset="0.45" stopColor="white" stopOpacity="1" />
            <Stop offset="0.55" stopColor="white" stopOpacity="1" />
            <Stop offset="0.65" stopColor="white" stopOpacity="0" />
            <Stop offset="1" stopColor="white" stopOpacity="0" />
          </LinearGradient>
        </Defs>
      </Svg>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
    
  },
  title: {
    position: 'absolute',
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    backgroundColor: 'white',
    paddingBottom: 2,
  }
});

export default SectionDivider;