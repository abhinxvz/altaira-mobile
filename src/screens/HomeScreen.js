import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import { newArrivals, categories, bestSellers } from '../lib/products';
import ProductCard from '../components/ProductCard';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();

  const handleCategoryPress = (categoryId) => {
    // Navigate to Shop tab with category parameter
    navigation.navigate('Shop', {
      screen: 'ShopMain',
      params: { category: categoryId }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>ALTAIRA</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>FIND YOUR VIBE. WEAR YOUR DRIP. OWN IT.</Text>
          <Text style={styles.heroDescription}>
            Browse our curated fits: made to boost your vibe, unlock your style, and let your individuality do the talking. #NOFEAR
          </Text>
          <TouchableOpacity 
            style={styles.shopButton}
            onPress={() => navigation.navigate('Shop')}
          >
            <Text style={styles.shopButtonText}>SHOP NOW</Text>
          </TouchableOpacity>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NEW ARRIVALS</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {newArrivals.slice(0, 6).map((product) => (
              <TouchableOpacity 
                key={product.id} 
                style={styles.productCardWrapper}
                onPress={() => navigation.navigate('Product', { product })}
              >
                <ProductCard product={product} />
              </TouchableOpacity>
            ))}
          </ScrollView>
          <TouchableOpacity 
            style={styles.viewAllButton}
            onPress={() => navigation.navigate('Shop')}
          >
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BROWSE BY CATEGORY</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => {
              // Custom position for each category to show models properly
              const imagePosition = category.id === 'swimwear' ? 'top 15%' : 'top';
              return (
                <TouchableOpacity 
                  key={category.id} 
                  style={styles.categoryCard}
                  onPress={() => handleCategoryPress(category.id)}
                >
                  <Image 
                    source={{ uri: category.image }} 
                    style={styles.categoryImage} 
                    contentFit="cover"
                    contentPosition={imagePosition}
                  />
                  <View style={styles.categoryOverlay}>
                    <Text style={styles.categoryName}>{category.name}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Top Selling */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TOP SELLING</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {bestSellers.slice(0, 6).map((product) => (
              <TouchableOpacity 
                key={product.id} 
                style={styles.productCardWrapper}
                onPress={() => navigation.navigate('Product', { product })}
              >
                <ProductCard product={product} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Footer spacing */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  logo: {
    fontFamily: 'Ofform-Regular',
    fontSize: 32,
    letterSpacing: 2,
  },
  hero: {
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 32,
  },
  heroTitle: {
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 28,
    lineHeight: 34,
    marginBottom: 16,
    color: '#000',
  },
  heroDescription: {
    fontFamily: 'Auren-Regular',
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(0,0,0,0.6)',
    marginBottom: 24,
  },
  shopButton: {
    backgroundColor: '#000',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    alignSelf: 'flex-start',
  },
  shopButtonText: {
    fontFamily: 'TRTCenzo-Bold',
    color: '#fff',
    fontSize: 14,
    letterSpacing: 1,
  },
  section: {
    paddingVertical: 24,
  },
  sectionTitle: {
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 20,
    paddingHorizontal: 16,
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  horizontalScroll: {
    paddingLeft: 16,
  },
  productCardWrapper: {
    width: width * 0.42,
    marginRight: 12,
  },
  viewAllButton: {
    alignSelf: 'center',
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    borderRadius: 50,
  },
  viewAllText: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 8,
  },
  categoryCard: {
    width: (width - 40) / 2,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  categoryName: {
    fontFamily: 'TRTCenzo-Bold',
    color: '#fff',
    fontSize: 15,
    letterSpacing: 0.5,
  },
});
