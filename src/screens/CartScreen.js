import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartScreen() {
  const navigation = useNavigation();
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { user } = useAuth();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before checkout.');
      return;
    }

    // Check if user is logged in
    if (!user) {
      Alert.alert(
        'Login Required',
        'Please login to proceed with checkout.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Login', onPress: () => navigation.navigate('Auth') }
        ]
      );
      return;
    }

    // User is logged in, navigate to checkout
    navigation.navigate('Checkout', { amount: cartTotal });
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>ALTAIRA</Text>
          <Text style={styles.headerSubtitle}>Your Cart</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="bag-outline" size={80} color="rgba(0,0,0,0.2)" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add items to get started</Text>
          <TouchableOpacity 
            style={styles.shopNowButton}
            onPress={() => navigation.navigate('Shop')}
          >
            <Text style={styles.shopNowText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>ALTAIRA</Text>
        <Text style={styles.headerSubtitle}>Your Cart ({cartItems.length} items)</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.cartList}>
        {cartItems.map((item, index) => (
          <View key={`${item.id}-${item.size}-${index}`} style={styles.cartItem}>
            <Image source={{ uri: item.image_url }} style={styles.itemImage} contentFit="cover" />
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.itemSize}>Size: {item.size}</Text>
              <Text style={styles.itemPrice}>Rs. {item.price.toLocaleString()}</Text>
              <View style={styles.quantityRow}>
                <View style={styles.quantityControls}>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                  >
                    <Ionicons name="remove" size={16} color="#000" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                  >
                    <Ionicons name="add" size={16} color="#000" />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => removeFromCart(item.id, item.size)}>
                  <Ionicons name="trash-outline" size={20} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>Rs. {cartTotal.toLocaleString()}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Shipping</Text>
          <Text style={styles.summaryValue}>Free</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>Rs. {cartTotal.toLocaleString()}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Ionicons name="lock-closed" size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
        {!user && (
          <Text style={styles.loginHint}>You'll need to login to complete your purchase</Text>
        )}
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    paddingHorizontal: 16, 
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: 'rgba(0,0,0,0.1)' 
  },
  logo: { 
    fontFamily: 'Ofform-Regular', 
    fontSize: 32, 
    letterSpacing: 2 
  },
  headerSubtitle: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)', 
    marginTop: 4 
  },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  emptyTitle: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 20, 
    marginTop: 20 
  },
  emptySubtitle: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)', 
    marginTop: 8 
  },
  shopNowButton: {
    backgroundColor: '#000',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 50,
    marginTop: 24,
  },
  shopNowText: {
    fontFamily: 'Auren-SemiBold',
    color: '#fff',
    fontSize: 14,
  },
  cartList: { flex: 1, padding: 16 },
  cartItem: { 
    flexDirection: 'row', 
    backgroundColor: '#f9f9f9', 
    borderRadius: 12, 
    padding: 12, 
    marginBottom: 12 
  },
  itemImage: { width: 100, height: 120, borderRadius: 8 },
  itemInfo: { flex: 1, marginLeft: 12, justifyContent: 'flex-start', gap: 4 },
  itemTitle: { 
    fontFamily: 'IntegralCF-Bold',
    fontSize: 14, 
    marginBottom: 6,
    lineHeight: 18,
  },
  itemSize: { 
    fontFamily: 'Auren-Regular',
    fontSize: 12, 
    color: 'rgba(0,0,0,0.5)',
    marginBottom: 4,
  },
  itemPrice: { 
    fontFamily: 'Auren-SemiBold',
    fontSize: 16, 
    marginTop: 4,
    marginBottom: 4,
  },
  quantityRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    marginTop: 8 
  },
  quantityControls: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 50, 
    paddingHorizontal: 4 
  },
  quantityButton: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center' },
  quantityText: { 
    fontFamily: 'Auren-SemiBold',
    fontSize: 14, 
    minWidth: 24, 
    textAlign: 'center' 
  },
  summary: { 
    padding: 20, 
    borderTopWidth: 1, 
    borderTopColor: 'rgba(0,0,0,0.1)', 
    backgroundColor: '#fff' 
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.6)' 
  },
  summaryValue: { 
    fontFamily: 'Auren-SemiBold',
    fontSize: 14 
  },
  divider: { height: 1, backgroundColor: 'rgba(0,0,0,0.1)', marginVertical: 12 },
  totalLabel: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 16 
  },
  totalValue: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 20 
  },
  checkoutButton: { 
    backgroundColor: '#000', 
    paddingVertical: 16, 
    borderRadius: 50, 
    alignItems: 'center', 
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  checkoutText: { 
    fontFamily: 'Auren-SemiBold',
    color: '#fff', 
    fontSize: 16 
  },
  loginHint: {
    fontFamily: 'Auren-Regular',
    fontSize: 12,
    color: 'rgba(0,0,0,0.4)',
    textAlign: 'center',
    marginTop: 12,
  },
});
