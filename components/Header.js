import React from 'react';
import { View, Text, TextInput, StyleSheet, Dimensions, Platform, TouchableOpacity } from 'react-native';
import Svg, { Path, Defs, RadialGradient, Stop, Rect, Circle, G, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

// 1. Wallet Icon (Brown/Orange style)
const WalletIcon = () => (
  <Svg width="20" height="16" viewBox="0 0 20 16" fill="none">
    <Rect x="1" y="1" width="18" height="14" rx="2" stroke="#5D2306" strokeWidth="1.5" fill="#F09248" />
    <Path d="M1 4H19" stroke="#5D2306" strokeWidth="1.5" />
    <Rect x="13" y="7" width="6" height="4" rx="1" fill="#FFD6AE" stroke="#5D2306" strokeWidth="1" />
  </Svg>
);

// 2. Menu Icon (Staggered Right Alignment)
const MenuIcon = () => (
  <Svg width="32" height="24" viewBox="0 0 32 24" fill="none">
    <Line x1="4" y1="6" x2="28" y2="6" stroke="#FFD600" strokeWidth="3" strokeLinecap="round" />
    <Line x1="10" y1="14" x2="28" y2="14" stroke="#FFD600" strokeWidth="3" strokeLinecap="round" />
    <Line x1="16" y1="22" x2="28" y2="22" stroke="#FFD600" strokeWidth="3" strokeLinecap="round" />
  </Svg>
);

// 3. Search Icon (Thin outline style)
const SearchIcon = () => (
  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="11" cy="11" r="8" />
    <Path d="M21 21L16.65 16.65" />
  </Svg>
);

// 4. Background Gradient & Mandala
const BackgroundDecoration = () => (
  <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
    <Defs>
       <RadialGradient id="grad" cx="20%" cy="20%" r="90%" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#FF9D00" />
          <Stop offset="1" stopColor="#FF5E00" />
      </RadialGradient>
    </Defs>
    <Rect x="0" y="0" width={width} height="100%" fill="url(#grad)" />
    
    {/* Mandala patterns on the right */}
    <G opacity="0.15" stroke="white" strokeWidth="1" fill="none">
       {/* Inner circles */}
       <Circle cx={width + 30} cy="80" r="80" />
       <Circle cx={width + 30} cy="80" r="110" />
       {/* Dashed ring */}
       <Circle cx={width + 30} cy="80" r="140" strokeDasharray="8, 8" />
       {/* Outer ring */}
       <Circle cx={width + 30} cy="80" r="170" />
       {/* Spokes */}
       <Path d={`M${width+30} 80 L${width-140} 80`} />
       <Path d={`M${width+30} 80 L${width-100} 220`} />
       <Path d={`M${width+30} 80 L${width-100} -60`} />
    </G>
  </Svg>
);

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.backgroundWrapper}>
        <BackgroundDecoration />
      </View>

      <View style={styles.safeArea}>
        
        <View style={styles.topNavRow}>
          <TouchableOpacity>
             <MenuIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.middleRow}>
          <View style={styles.textContainer}>
            <Text style={styles.greetingText}>Hello,</Text>
            <Text style={styles.userNameText}>Samridhi</Text>
          </View>
          
          <View style={styles.walletContainer}>
            <View style={styles.walletBadge}>
              <WalletIcon />
              <Text style={styles.walletText}>₹400</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <View style={styles.iconWrapper}>
              <SearchIcon />
            </View>
            <TextInput 
              placeholder="Search for astrologer or expertise" 
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    height: 230, // Exact height to fit components
    position: 'relative',
    backgroundColor: '#FF5E00', 
  },
  backgroundWrapper: {
    ...StyleSheet.absoluteFillObject,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 40 : 50,
    paddingHorizontal: 20,
    justifyContent: 'flex-start',
  },

  topNavRow: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  
  middleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  textContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  greetingText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 4,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
    opacity: 0.95,
  },
  userNameText: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  walletContainer: {
    paddingBottom: 4,
  },
  walletBadge: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
    gap: 8,
  },
  walletText: {
    color: '#333',
    fontSize: 15,
    fontWeight: '600',
  },

  searchRow: {
    width: '100%',
  },
  searchBar: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
  },
  iconWrapper: {
    marginRight: 12,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
  },
});

export default Header;