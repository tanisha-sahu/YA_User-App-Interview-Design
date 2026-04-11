import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import Svg, { Path, Circle, Defs, RadialGradient, Stop, G } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const TAB_WIDTH = width / 5;

const ACTIVE_COLOR = '#FF6B00';
const INACTIVE_COLOR = '#757575';
const BG_COLOR = '#FFFFFF';


const HomeIcon = ({ active }) => (
  <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <Defs>
      <RadialGradient id="sunGrad" cx="16" cy="16" r="12" gradientUnits="userSpaceOnUse">
        <Stop offset="0.3" stopColor="#FFD600" />
        <Stop offset="1" stopColor="#FF8A00" />
      </RadialGradient>
    </Defs>
    <G transform="translate(1,1)">
      {/* Spiky Rays */}
      <Path 
        d="M15 0L16.5 4L20.5 2.5L20 6.5L24.5 6.5L22.5 10.5L26.5 12L23.5 15L27 17.5L23.5 19.5L25.5 23L21.5 23.5L22 28L18.5 25L16.5 29L15 25.5L13.5 29L11.5 25L8 28L8.5 23.5L4.5 23L6.5 19.5L3 17.5L6.5 15L3.5 12L7.5 10.5L5.5 6.5L10 6.5L9.5 2.5L13.5 4L15 0Z" 
        fill={active ? "#B34B00" : INACTIVE_COLOR} // Dark orange/brown rays
        stroke="none"
      />
      <Circle cx="15" cy="15" r="7.5" fill="url(#sunGrad)" stroke="#B34B00" strokeWidth="1.5"/>
    </G>
  </Svg>
);

const CallIcon = () => (
  <Svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={INACTIVE_COLOR} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </Svg>
);

const ChatIcon = () => (
  <Svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={INACTIVE_COLOR} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <Circle cx="8" cy="11" r="0.5" fill={INACTIVE_COLOR} stroke="none"/>
    <Circle cx="12" cy="11" r="0.5" fill={INACTIVE_COLOR} stroke="none"/>
    <Circle cx="16" cy="11" r="0.5" fill={INACTIVE_COLOR} stroke="none"/>
  </Svg>
);

const CartIcon = () => (
  <Svg width="34" height="34" viewBox="0 0 24 24" fill="#FFF8F0">
    <Path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="none"/>
    <Path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" fill="#FFF8F0"/>
    <Circle cx="9" cy="21" r="1.5" fill="#FFF8F0"/>
    <Circle cx="20" cy="21" r="1.5" fill="#FFF8F0"/>
  </Svg>
);

const Footer = () => {
  const insets = useSafeAreaInsets();
  const BASE_HEIGHT = 68;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom, height: BASE_HEIGHT + insets.bottom }]}>
      
      {/* Active Tab Indicator (Top Purple Line) */}
      <View style={[styles.activeIndicator, { left: 0 }]} />

      {/* 1. Home (Active) */}
      <TouchableOpacity style={styles.tab} activeOpacity={0.8}>
        <HomeIcon active={true} />
        <Text style={[styles.label, styles.activeLabel]}>Home</Text>
      </TouchableOpacity>

      {/* 2. Call */}
      <TouchableOpacity style={styles.tab} activeOpacity={0.8}>
        <CallIcon />
        <Text style={styles.label}>Call</Text>
      </TouchableOpacity>

      {/* 3. Mall (Center Floating) */}
      <View style={styles.centerTabContainer}>
        <TouchableOpacity style={styles.centerButton} activeOpacity={0.9}>
          <CartIcon />
        </TouchableOpacity>
        <Text style={[styles.label, styles.centerLabel]}>Mall</Text>
      </View>

      {/* 4. Chat */}
      <TouchableOpacity style={styles.tab} activeOpacity={0.8}>
        <ChatIcon />
        <Text style={styles.label}>Chat</Text>
      </TouchableOpacity>

      {/* 5. Profile */}
      <TouchableOpacity style={styles.tab} activeOpacity={0.8}>
        <Image 
          source={{ uri: 'https://api.builder.io/api/v1/image/assets/TEMP/2a5a8ebc1c56a72913f6e2b342bb45cd21d2f20d?width=48' }} 
          style={styles.avatar}
        />
        <Text style={styles.label}>Profile</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: BG_COLOR,
    alignItems: 'center',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 15,
    borderTopWidth: 0, 
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    width: TAB_WIDTH,
    height: 3,
    backgroundColor: ACTIVE_COLOR,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    paddingTop: 8,
  },
  label: {
    fontSize: 12,
    color: INACTIVE_COLOR,
    marginTop: 5,
    fontWeight: '400',
    fontFamily: 'System',
  },
  activeLabel: {
    color: ACTIVE_COLOR,
    fontWeight: '700',
  },
  centerTabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end', 
    height: '100%',
    paddingBottom: 8,
    zIndex: 10, 
  },
  centerButton: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#FF6B00',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: -28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    borderWidth: 0,
  },
  centerLabel: {
    marginTop: 40,
    color: '#757575',
    fontWeight: '400',
  },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
});

export default Footer;