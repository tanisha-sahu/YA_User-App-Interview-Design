import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";

// --- Icons ---

const HeartIcon = () => (
  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F1F1F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </Svg>
);

const TopSelling = () => (
  <View style={styles.section}>
    {/* Header */}
    <View style={styles.header}>
      <Text style={styles.heading}>Top Selling</Text>
      <Text style={styles.link}>See All</Text>
    </View>

    {/* Product List */}
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    >
      {/* Product 1 */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.favBtn}>
          <HeartIcon />
        </TouchableOpacity>
        <Image
          source={{ uri: "https://api.builder.io/api/v1/image/assets/TEMP/f4fed3f31ed0089323190b0444fe29a3b6f4a221?width=318" }}
          style={styles.image}
        />
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={1}>Red Jasper Mala</Text>
          <Text style={styles.price}>$148.00</Text>
        </View>
      </View>

      {/* Product 2 (With Discount) */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.favBtn}>
          <HeartIcon />
        </TouchableOpacity>
        <Image
          source={{ uri: "https://api.builder.io/api/v1/image/assets/TEMP/c6573f97140c0219fc3b21b965294352de1a1a91?width=318" }}
          style={styles.image}
        />
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={1}>7 Chakra Bracelet 8 mm</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>$55.00</Text>
            <Text style={styles.oldPrice}>$100.97</Text>
          </View>
        </View>
      </View>

      {/* Product 3 */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.favBtn}>
          <HeartIcon />
        </TouchableOpacity>
        <Image
          source={{ uri: "https://media-assets.grailed.com/prd/listing/temp/c027c6c4733d497cb47405e7282102c4" }}
          style={styles.image}
        />
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={1}>Men's Coaches Jacket</Text>
          <Text style={styles.price}>$66.97</Text>
        </View>
      </View>

    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F1F1F",
  },
  link: {
    fontSize: 15,
    color: "#1F1F1F",
    fontWeight: "400",
  },
  listContent: {
    paddingLeft: 16,
    paddingRight: 4, 
  },
  card: {
    width: 160,
    backgroundColor: "#F4F4F4", 
    borderRadius: 8,
    marginRight: 12,
    overflow: 'hidden',
    paddingBottom: 12,
  },
  favBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
  },
  image: {
    width: '100%',
    height: 220, 
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    resizeMode: 'cover',
  },
  details: {
    paddingHorizontal: 10,
    paddingTop: 12,
  },
  name: {
    fontSize: 13,
    color: "#1F1F1F",
    fontWeight: "400",
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1F1F1F",
  },
  oldPrice: {
    fontSize: 12,
    color: "#888",
    textDecorationLine: 'line-through',
    fontWeight: "400",
  },
});

export default TopSelling;