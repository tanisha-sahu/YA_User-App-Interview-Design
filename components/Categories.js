import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import Svg, { Path, Circle, G, Ellipse } from "react-native-svg";

const Sparkle = ({ x, y, scale = 1 }) => (
  <G transform={`translate(${x}, ${y}) scale(${scale})`}>
    <Path d="M4 0 L5 3 L8 4 L5 5 L4 8 L3 5 L0 4 L3 3 Z" fill="white" />
  </G>
);

const CrystalIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <G fill="white">
      <Path d="M18 6 C 16 6, 15 9, 18 12 C 21 9, 20 6, 18 6 Z" />
      <Path d="M18 30 C 16 30, 15 27, 18 24 C 21 27, 20 30, 18 30 Z" />
      <Path d="M6 18 C 6 20, 9 21, 12 18 C 9 15, 6 16, 6 18 Z" />
      <Path d="M30 18 C 30 20, 27 21, 24 18 C 27 15, 30 16, 30 18 Z" />
      
      <Path d="M9.5 9.5 C 8 11, 10 13, 13.5 13.5 C 13 10, 11 8, 9.5 9.5 Z" />
      <Path d="M26.5 9.5 C 28 11, 26 13, 22.5 13.5 C 23 10, 25 8, 26.5 9.5 Z" />
      <Path d="M9.5 26.5 C 8 25, 10 23, 13.5 22.5 C 13 26, 11 28, 9.5 26.5 Z" />
      <Path d="M26.5 26.5 C 28 25, 26 23, 22.5 22.5 C 23 26, 25 28, 26.5 26.5 Z" />
      
      <Circle cx="18" cy="18" r="3" />
    </G>
  </Svg>
);

const BeadsIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <Sparkle x={10} y={6} scale={0.5} />
    <Sparkle x={24} y={4} scale={0.4} />
    
    <G stroke="white" strokeWidth="1.5" fill="none">
      <Circle cx="8" cy="18" r="2.5" />
      <Circle cx="10" cy="14" r="2.5" />
      <Circle cx="13.5" cy="11.5" r="2.5" />
      <Circle cx="18" cy="10.5" r="2.5" />
      <Circle cx="22.5" cy="11.5" r="2.5" />
      <Circle cx="26" cy="14" r="2.5" />
      <Circle cx="28" cy="18" r="2.5" />
      
      <Circle cx="26" cy="22" r="2.5" />
      <Circle cx="22.5" cy="24.5" r="2.5" />
      <Circle cx="18" cy="25.5" r="2.5" />
      <Circle cx="13.5" cy="24.5" r="2.5" />
      <Circle cx="10" cy="22" r="2.5" />
    </G>
  </Svg>
);

const RingIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <Sparkle x={6} y={10} scale={0.6} />
    
    <G transform="translate(1, 2)">
      <Path d="M7 18 Q 7 12, 17 12 Q 27 12, 27 18" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />

      <Path d="M5 19 C 5 25, 29 25, 29 19 C 29 18, 27 16, 25 16" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
      <Path d="M5 19 C 5 18, 7 16, 9 16" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />

      <Path d="M11.5 9 L 14 6 L 20 6 L 22.5 9 L 20 14 L 14 14 Z" fill="white" stroke="white" strokeWidth="1" strokeLinejoin="round"/>

      <Path d="M14 6 L 17 9 L 14 14" stroke="#5B0096" strokeWidth="0.8" />
      <Path d="M20 6 L 17 9 L 20 14" stroke="#5B0096" strokeWidth="0.8" />
      <Path d="M11.5 9 L 22.5 9" stroke="#5B0096" strokeWidth="0.8" />
      <Path d="M17 9 L 17 6" stroke="#5B0096" strokeWidth="0.8" />
    </G>
  </Svg>
);

const HeartIcon = () => (
  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#272727" strokeWidth="2">
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </Svg>
);

const CategoryItem = ({ label, Icon }) => (
  <View style={styles.catItem}>
    <View style={styles.catIconOuter}>
      <View style={styles.catIconInner}>
        <Icon />
      </View>
    </View>
    <Text style={styles.catLabel}>{label}</Text>
  </View>
);

export const Categories = () => (
  <View style={styles.section}>
    <View style={styles.header}>
      <Text style={styles.heading}>Categories</Text>
      <Text style={styles.link}>See All</Text>
    </View>

    <View style={styles.catGrid}>
      <CategoryItem label="Crystals" Icon={CrystalIcon} />
      <CategoryItem label="Aroma Oils" Icon={BeadsIcon} />
      <CategoryItem label="Gemstones" Icon={RingIcon} />
      <CategoryItem label="Rudraksha" Icon={BeadsIcon} />
    </View>
  </View>
);

export const TopSelling = () => (
  <View style={styles.section}>
    <View style={styles.header}>
      <Text style={styles.heading}>Top Selling</Text>
      <Text style={styles.link}>See All</Text>
    </View>

    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.carouselRow}
    >
      {[1, 2, 3].map((item, index) => (
        <View key={index} style={styles.productCard}>
          <TouchableOpacity style={styles.favBtn}>
            <HeartIcon />
          </TouchableOpacity>

          <Image
            source={{
              uri: "https://api.builder.io/api/v1/image/assets/TEMP/f4fed3f31ed0089323190b0444fe29a3b6f4a221?width=318",
            }}
            style={styles.prodImg}
          />

          <View style={styles.prodInfo}>
            <Text style={styles.prodName}>Red Jasper Mala</Text>
            <Text style={styles.prodPrice}>₹148.00</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  section: {
    marginVertical: 20,
    paddingLeft: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 16,
    marginBottom: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#272727",
  },
  link: {
    fontSize: 16,
    color: "#444", 
    fontWeight: "400",
  },

  catGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 16,
  },
  catItem: {
    alignItems: "center",
    width: 80,
  },
  
  catIconOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 3, 
    borderColor: "#5B0096",
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    padding: 3,
  },
  catIconInner: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
    backgroundColor: "#5B0096",
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  catLabel: {
    fontSize: 13,
    marginTop: 8,
    color: "#272727",
    fontWeight: "400",
    textAlign: "center",
  },

  carouselRow: {
    paddingRight: 16,
    flexDirection: "row",
  },
  productCard: {
    width: 160,
    backgroundColor: "#F4F4F4",
    borderRadius: 8,
    marginRight: 12,
    position: 'relative',
  },
  favBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 20,
    padding: 5,
  },
  prodImg: {
    width: "100%",
    height: 220, 
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  prodInfo: {
    padding: 10,
  },
  prodName: {
    fontSize: 13,
    color: "#272727",
    marginBottom: 4,
    fontWeight: "400",
  },
  prodPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: "#272727",
  },
});