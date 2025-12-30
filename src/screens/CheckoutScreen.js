import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

// Razorpay Key from web version
const RAZORPAY_KEY = 'rzp_live_Wo6Eq2s1nNcJBi';

export default function CheckoutScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { cartTotal, clearCart, cartItems } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const amount = route.params?.amount || cartTotal;

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      // For demo purposes, we'll simulate a successful payment
      // In production, you would:
      // 1. Create an order on your backend
      // 2. Get the order_id from Razorpay
      // 3. Open Razorpay checkout
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success
      Alert.alert(
        'Payment Successful! 🎉',
        `Your order has been placed successfully.\n\nOrder Total: Rs. ${amount.toLocaleString()}\n\nYou will receive a confirmation email shortly.`,
        [
          {
            text: 'Continue Shopping',
            onPress: () => {
              clearCart();
              navigation.navigate('Home', { screen: 'HomeMain' });
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Payment Failed', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const openRazorpayDocs = async () => {
    // This opens Razorpay's test page - for demo purposes
    await WebBrowser.openBrowserAsync('https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.secureIcon}>
          <Ionicons name="lock-closed" size={18} color="#4CAF50" />
        </View>
      </View>

      <View style={styles.content}>
        {/* Order Summary */}
        <View style={styles.orderSummary}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
          {cartItems.map((item, index) => (
            <View key={`${item.id}-${index}`} style={styles.orderItem}>
              <View style={styles.orderItemInfo}>
                <Text style={styles.orderItemName} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.orderItemDetails}>Size: {item.size} × {item.quantity}</Text>
              </View>
              <Text style={styles.orderItemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</Text>
            </View>
          ))}
          
          <View style={styles.divider} />
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>Rs. {amount.toLocaleString()}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Shipping</Text>
            <Text style={styles.shippingFree}>FREE</Text>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.totalRow}>
            <Text style={styles.grandTotalLabel}>Total</Text>
            <Text style={styles.grandTotalValue}>Rs. {amount.toLocaleString()}</Text>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.paymentSection}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          <TouchableOpacity style={styles.paymentOption} activeOpacity={0.8}>
            <View style={styles.paymentOptionLeft}>
              <View style={styles.radioSelected}>
                <View style={styles.radioInner} />
              </View>
              <View>
                <Text style={styles.paymentOptionTitle}>Razorpay</Text>
                <Text style={styles.paymentOptionDesc}>Cards, UPI, Netbanking, Wallets</Text>
              </View>
            </View>
            <Ionicons name="card" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* User Info */}
        <View style={styles.userSection}>
          <Text style={styles.sectionTitle}>Billing Details</Text>
          <View style={styles.userInfo}>
            <Ionicons name="mail-outline" size={18} color="rgba(0,0,0,0.5)" />
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
        </View>
      </View>

      {/* Pay Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={handlePayment}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="lock-closed" size={18} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.payButtonText}>Pay Rs. {amount.toLocaleString()}</Text>
            </>
          )}
        </TouchableOpacity>
        <View style={styles.secureNote}>
          <Ionicons name="shield-checkmark" size={14} color="#4CAF50" />
          <Text style={styles.secureNoteText}>Secured by Razorpay</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 18,
  },
  secureIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 16,
    marginBottom: 16,
  },
  orderSummary: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderItemInfo: {
    flex: 1,
    marginRight: 12,
  },
  orderItemName: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
    marginBottom: 2,
  },
  orderItemDetails: {
    fontFamily: 'Auren-Regular',
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
  },
  orderItemPrice: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    fontFamily: 'Auren-Regular',
    fontSize: 14,
    color: 'rgba(0,0,0,0.6)',
  },
  totalValue: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
  },
  shippingFree: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
    color: '#4CAF50',
  },
  grandTotalLabel: {
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 16,
  },
  grandTotalValue: {
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 20,
  },
  paymentSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#000',
  },
  paymentOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#000',
  },
  paymentOptionTitle: {
    fontFamily: 'Auren-SemiBold',
    fontSize: 14,
  },
  paymentOptionDesc: {
    fontFamily: 'Auren-Regular',
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
  },
  userSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userEmail: {
    fontFamily: 'Auren-Regular',
    fontSize: 14,
    marginLeft: 10,
    color: 'rgba(0,0,0,0.7)',
  },
  footer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  payButton: {
    backgroundColor: '#000',
    paddingVertical: 18,
    borderRadius: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonDisabled: {
    backgroundColor: '#666',
  },
  payButtonText: {
    fontFamily: 'Auren-SemiBold',
    color: '#fff',
    fontSize: 16,
  },
  secureNote: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  secureNoteText: {
    fontFamily: 'Auren-Regular',
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
    marginLeft: 6,
  },
});
