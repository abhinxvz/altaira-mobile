import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions, Alert, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useState, useRef } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { getProductDetails } from '../lib/productDetails';

const { width } = Dimensions.get('window');
const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ProductScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { product } = route.params;
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const flatListRef = useRef(null);

  // Get detailed product info
  const details = getProductDetails(product.id);
  const images = details?.images || [product.image_url];
  const description = details?.description || 'No description available.';

  const handleAddToCart = () => {
    if (!product.inStock) {
      Alert.alert('Sold Out', 'This product is currently out of stock.');
      return;
    }
    addToCart(product, selectedSize, quantity);
    Alert.alert('Added to Cart', `${product.title} has been added to your cart.`);
  };

  const hasDiscount = product.discount_price > 0 && product.discount_price > product.price;
  const discountPercent = hasDiscount 
    ? Math.round(((product.discount_price - product.price) / product.discount_price) * 100)
    : 0;

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveImageIndex(viewableItems[0].index);
    }
  }).current;

  const renderImageItem = ({ item }) => (
    <Image 
      source={{ uri: item }} 
      style={styles.productImage} 
      contentFit="cover"
      contentPosition="top"
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styles.imageContainer}>
          <FlatList
            ref={flatListRef}
            data={images}
            renderItem={renderImageItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
          />
          {hasDiscount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{discountPercent}%</Text>
            </View>
          )}
          {!product.inStock && (
            <View style={styles.soldOutOverlay}>
              <Text style={styles.soldOutText}>SOLD OUT</Text>
            </View>
          )}
          {/* Image Indicators */}
          <View style={styles.imageIndicators}>
            {images.map((_, index) => (
              <View 
                key={index} 
                style={[styles.indicator, activeImageIndex === index && styles.indicatorActive]} 
              />
            ))}
          </View>
        </View>

        {/* Thumbnail Strip */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbnailStrip}>
          {images.map((img, index) => (
            <TouchableOpacity 
              key={index} 
              onPress={() => {
                flatListRef.current?.scrollToIndex({ index, animated: true });
                setActiveImageIndex(index);
              }}
              style={[styles.thumbnail, activeImageIndex === index && styles.thumbnailActive]}
            >
              <Image source={{ uri: img }} style={styles.thumbnailImage} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>Rs. {product.price.toLocaleString()}</Text>
            {hasDiscount && (
              <>
                <Text style={styles.originalPrice}>Rs. {product.discount_price.toLocaleString()}</Text>
                <View style={styles.discountTag}>
                  <Text style={styles.discountTagText}>-{discountPercent}%</Text>
                </View>
              </>
            )}
          </View>

          {/* Size Selection */}
          <View style={styles.sizeSection}>
            <Text style={styles.sectionLabel}>Select Size</Text>
            <View style={styles.sizeGrid}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[styles.sizeButton, selectedSize === size && styles.sizeButtonActive]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text style={[styles.sizeText, selectedSize === size && styles.sizeTextActive]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quantity */}
          <View style={styles.quantitySection}>
            <Text style={styles.sectionLabel}>Quantity</Text>
            <View style={styles.quantityControls}>
              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={20} color="#000" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={20} color="#000" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Add to Cart Button */}
          <TouchableOpacity 
            style={[styles.addToCartButton, !product.inStock && styles.addToCartButtonDisabled]}
            onPress={handleAddToCart}
          >
            <Text style={styles.addToCartText}>
              {product.inStock ? 'Add to Cart' : 'Sold Out'}
            </Text>
          </TouchableOpacity>

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.descriptionTitle}>Product Details</Text>
            <Text style={styles.descriptionText}>{description}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontFamily: 'Auren-SemiBold', fontSize: 16 },
  imageContainer: { width: width, height: width * 1.2, position: 'relative' },
  productImage: { width: width, height: width * 1.2 },
  discountBadge: {
    position: 'absolute', top: 16, left: 16,
    backgroundColor: '#FF3B30', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50,
  },
  discountText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  soldOutOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center',
  },
  soldOutText: { color: '#fff', fontSize: 24, fontWeight: '800', letterSpacing: 2 },
  imageIndicators: {
    position: 'absolute', bottom: 16, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'center', gap: 8,
  },
  indicator: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.5)' },
  indicatorActive: { backgroundColor: '#fff', width: 24 },
  thumbnailStrip: { paddingHorizontal: 16, paddingVertical: 12 },
  thumbnail: { width: 60, height: 80, marginRight: 8, borderRadius: 8, borderWidth: 2, borderColor: 'transparent' },
  thumbnailActive: { borderColor: '#000' },
  thumbnailImage: { width: '100%', height: '100%', borderRadius: 6 },
  productInfo: { padding: 20 },
  category: {
    fontFamily: 'Auren-Regular', fontSize: 12, color: 'rgba(0,0,0,0.5)',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8,
  },
  title: { fontFamily: 'IntegralCF-Bold', fontSize: 22, marginBottom: 20, lineHeight: 28 },
  priceContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, gap: 12, flexWrap: 'wrap', marginTop: 4 },
  price: { fontFamily: 'Auren-SemiBold', fontSize: 26 },
  originalPrice: { fontFamily: 'Auren-Regular', fontSize: 18, color: 'rgba(0,0,0,0.4)', textDecorationLine: 'line-through' },
  discountTag: { backgroundColor: 'rgba(255,59,48,0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 50 },
  discountTagText: { color: '#FF3B30', fontSize: 12, fontWeight: '600' },
  sizeSection: { marginBottom: 24 },
  sectionLabel: { fontFamily: 'Auren-SemiBold', fontSize: 14, marginBottom: 12, color: 'rgba(0,0,0,0.7)' },
  sizeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  sizeButton: {
    width: 50, height: 50, borderRadius: 50,
    borderWidth: 1, borderColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  sizeButtonActive: { backgroundColor: '#000', borderColor: '#000' },
  sizeText: { fontFamily: 'Auren-Regular', fontSize: 13 },
  sizeTextActive: { color: '#fff' },
  quantitySection: { marginBottom: 24 },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  quantityButton: {
    width: 44, height: 44, borderRadius: 50,
    backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center',
  },
  quantityText: { fontFamily: 'Auren-SemiBold', fontSize: 18, minWidth: 30, textAlign: 'center' },
  addToCartButton: {
    backgroundColor: '#000', paddingVertical: 18, borderRadius: 50, alignItems: 'center', marginTop: 8,
  },
  addToCartButtonDisabled: { backgroundColor: '#ccc' },
  addToCartText: { fontFamily: 'Auren-SemiBold', color: '#fff', fontSize: 16 },
  descriptionSection: { marginTop: 32, paddingTop: 24, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.1)' },
  descriptionTitle: { fontFamily: 'TRTCenzo-Bold', fontSize: 18, marginBottom: 16 },
  descriptionText: { fontFamily: 'Auren-Regular', fontSize: 14, lineHeight: 22, color: 'rgba(0,0,0,0.7)' },
});
