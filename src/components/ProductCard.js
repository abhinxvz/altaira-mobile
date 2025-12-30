import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

export default function ProductCard({ product }) {
  const { title, image_url, price, discount_price, inStock } = product;
  
  const hasDiscount = discount_price > 0 && discount_price > price;
  const discountPercent = hasDiscount 
    ? Math.round(((discount_price - price) / discount_price) * 100)
    : 0;

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: image_url }} 
          style={styles.image} 
          contentFit="cover"
          contentPosition="top"
        />
        {hasDiscount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discountPercent}%</Text>
          </View>
        )}
        {!inStock && (
          <View style={styles.soldOutBadge}>
            <Text style={styles.soldOutText}>Sold Out</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>Rs. {price.toLocaleString()}</Text>
          {hasDiscount && (
            <Text style={styles.originalPrice}>Rs. {discount_price.toLocaleString()}</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 3/4,
    borderRadius: 12,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 50,
  },
  discountText: {
    fontFamily: 'Auren-SemiBold',
    color: '#fff',
    fontSize: 10,
  },
  soldOutBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 50,
  },
  soldOutText: {
    fontFamily: 'Auren-SemiBold',
    color: '#fff',
    fontSize: 10,
  },
  info: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  title: {
    fontFamily: 'IntegralCF-Bold',
    fontSize: 12,
    marginBottom: 4,
    lineHeight: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
  },
  originalPrice: {
    fontFamily: 'Auren-Regular',
    fontSize: 12,
    color: 'rgba(0,0,0,0.4)',
    textDecorationLine: 'line-through',
  },
});
