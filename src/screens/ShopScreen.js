import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getAllProducts, getProductsByCategory, categories } from '../lib/products';
import ProductCard from '../components/ProductCard';

const { width } = Dimensions.get('window');

export default function ShopScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState('newest');

  // Update category when params change
  useEffect(() => {
    if (route.params?.category) {
      setSelectedCategory(route.params.category);
    }
  }, [route.params?.category]);

  // Fetch products when category or sort changes
  useEffect(() => {
    let data = selectedCategory === 'all' 
      ? getAllProducts() 
      : getProductsByCategory(selectedCategory);
    
    // Sort products
    if (sortBy === 'price-low') {
      data = [...data].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      data = [...data].sort((a, b) => b.price - a.price);
    }
    
    setProducts(data);
  }, [selectedCategory, sortBy]);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity 
      style={styles.productWrapper}
      onPress={() => navigation.navigate('Product', { product: item })}
    >
      <ProductCard product={item} />
    </TouchableOpacity>
  );

  const getCategoryName = () => {
    if (selectedCategory === 'all') return 'All Products';
    const cat = categories.find(c => c.id === selectedCategory);
    return cat ? cat.name : 'All Products';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>ALTAIRA</Text>
        <Text style={styles.headerSubtitle}>{getCategoryName()}</Text>
      </View>

      {/* Category Filter */}
      <View style={styles.filterSection}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoryContent}
        >
          <TouchableOpacity 
            style={[styles.categoryChip, selectedCategory === 'all' && styles.categoryChipActive]}
            onPress={() => handleCategorySelect('all')}
          >
            <Text style={[styles.categoryChipText, selectedCategory === 'all' && styles.categoryChipTextActive]}>
              All
            </Text>
          </TouchableOpacity>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat.id}
              style={[styles.categoryChip, selectedCategory === cat.id && styles.categoryChipActive]}
              onPress={() => handleCategorySelect(cat.id)}
            >
              <Text style={[styles.categoryChipText, selectedCategory === cat.id && styles.categoryChipTextActive]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sort & Count Row */}
      <View style={styles.sortRow}>
        <Text style={styles.productCount}>{products.length} Products</Text>
        <View style={styles.sortOptions}>
          {[
            { id: 'newest', label: 'New' },
            { id: 'price-low', label: 'Low' },
            { id: 'price-high', label: 'High' },
          ].map((sort) => (
            <TouchableOpacity 
              key={sort.id}
              style={[styles.sortChip, sortBy === sort.id && styles.sortChipActive]}
              onPress={() => setSortBy(sort.id)}
            >
              <Text style={[styles.sortChipText, sortBy === sort.id && styles.sortChipTextActive]}>
                {sort.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Products Grid */}
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.productsGrid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        }
      />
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
  headerSubtitle: {
    fontFamily: 'Auren-Regular',
    fontSize: 14,
    color: 'rgba(0,0,0,0.5)',
    marginTop: 4,
  },
  filterSection: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  categoryContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
  },
  categoryChipActive: {
    backgroundColor: '#000',
  },
  categoryChipText: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 13,
    color: '#000',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  productCount: {
    fontFamily: 'Auren-Regular',
    fontSize: 13,
    color: 'rgba(0,0,0,0.5)',
  },
  sortOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sortChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 50,
    backgroundColor: '#f5f5f5',
  },
  sortChipActive: {
    backgroundColor: '#000',
  },
  sortChipText: {
    fontFamily: 'Auren-Regular',
    fontSize: 12,
    color: '#666',
  },
  sortChipTextActive: {
    color: '#fff',
  },
  productsGrid: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 20,
  },
  productWrapper: {
    width: (width - 36) / 2,
    marginHorizontal: 4,
    marginBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontFamily: 'Auren-Regular',
    fontSize: 16,
    color: 'rgba(0,0,0,0.4)',
  },
});
