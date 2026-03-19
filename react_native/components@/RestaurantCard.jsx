import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

export default function RestaurantCard({ restaurant, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: restaurant?.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{restaurant?.name}</Text>
        <Text style={styles.cuisine}>{restaurant?.cuisine}</Text>
        
        <View style={styles.meta}>
          <View style={styles.rating}>
            <Ionicons name="star" size={16} color={Colors.warning} />
            <Text style={styles.ratingText}>{restaurant?.rating}</Text>
            <Text style={styles.reviews}>({restaurant?.reviews}+)</Text>
          </View>
          
          <View style={styles.delivery}>
            <Ionicons name="time" size={16} color={Colors.gray} />
            <Text style={styles.deliveryTime}>{restaurant?.deliveryTime}分钟</Text>
          </View>
          
          <Text style={styles.minOrder}>¥{restaurant?.minOrder}起送</Text>
        </View>
        
        {restaurant?.deliveryFee === 0 && (
          <View style={styles.freeDelivery}>
            <Text style={styles.freeDeliveryText}>免配送费</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  cuisine: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 2,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    flexWrap: 'wrap',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  ratingText: {
    marginLeft: 4,
    fontWeight: '600',
    color: Colors.text,
  },
  reviews: {
    marginLeft: 4,
    color: Colors.gray,
    fontSize: 12,
  },
  delivery: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  deliveryTime: {
    marginLeft: 4,
    color: Colors.text,
    fontSize: 12,
  },
  minOrder: {
    color: Colors.gray,
    fontSize: 12,
  },
  freeDelivery: {
    marginTop: 6,
    backgroundColor: Colors.secondary,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  freeDeliveryText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
});