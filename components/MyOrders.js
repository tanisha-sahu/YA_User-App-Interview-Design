import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

// 1. Right Arrow Icon for "View Chat" (Exact match)
const ArrowIcon = () => (
  <Svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <Circle cx="7" cy="7" r="6.5" stroke="#9300E8" strokeWidth="1" />
    <Path d="M5.5 4L8.5 7L5.5 10" stroke="#9300E8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const OrderCard = ({ name, date, image }) => (
  <View style={styles.card}>
    <Image source={{ uri: image }} style={styles.avatar} />
    
    <View style={styles.content}>
      {/* Header: Name + Date */}
      <View>
        <View style={styles.headerTopRow}>
             <Text style={styles.name}>{name}</Text>
             <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      {/* Actions: Chat Again Button + View Chat Link */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.chatAgainBtn} activeOpacity={0.8}>
          <Text style={styles.chatAgainText}>Chat Again</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.viewChatBtn} activeOpacity={0.6}>
          <Text style={styles.viewChatText}>View Chat</Text>
          <View style={styles.iconWrapper}>
            <ArrowIcon />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const MyOrders = () => {
  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContainer}
        decelerationRate="fast"
        snapToInterval={314} // card width (300) + margin (14)
      >
        <OrderCard 
          name="Yogeshwar" 
          date="12/09/23" 
          image="https://api.builder.io/api/v1/image/assets/TEMP/1327bd257fb997ac04c52f0ab2cb5f29fc1e6f27?width=132"
        />
        <OrderCard 
          name="Acharya V." 
          date="10/09/23" 
          image="https://api.builder.io/api/v1/image/assets/TEMP/009b69c8a1a3dad454fd357f54b26b25dc04d435?width=198"
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  card: {
    width: 300,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 18, 
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 14,
    backgroundColor: '#f0f0f0',
  },
  content: {
    flex: 1,
    minHeight: 70, 
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: '500',
    color: '#000',
  },
  date: {
    fontSize: 12, 
    color: '#9CA3AF',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  chatAgainBtn: {
    backgroundColor: '#BF00FF',
    paddingVertical: 8, 
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  chatAgainText: {
    color: '#FFF',
    fontSize: 14, 
    fontWeight: '600', 
  },
  viewChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  viewChatText: {
    fontSize: 14, 
    color: '#000',
    fontWeight: '400', 
  },
  iconWrapper: {
    marginTop: 1,
  }
});

export default MyOrders;