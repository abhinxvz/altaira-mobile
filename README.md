# Altaira Mobile App

React Native mobile app for Altaira fashion store, built with Expo.

## Features

- Home screen with hero section, new arrivals, and categories
- Shop screen with category filtering and sorting
- Product detail screen with size selection and add to cart
- Cart screen with quantity management
- Account screen with Supabase authentication
- Matching UI design with the website

## Setup

1. Install dependencies:
```bash
cd altaira-mobile
npm install
```

2. Add assets (create these files in the `assets` folder):
   - `icon.png` (1024x1024) - App icon
   - `splash.png` (1284x2778) - Splash screen
   - `adaptive-icon.png` (1024x1024) - Android adaptive icon
   - `favicon.png` (48x48) - Web favicon

3. Start the development server:
```bash
npx expo start
```

4. Run on device:
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Scan QR code with Expo Go app on your phone

## Building for Production

### Android APK
```bash
npx expo build:android -t apk
```

### iOS
```bash
npx expo build:ios
```

### Using EAS Build (Recommended)
```bash
npm install -g eas-cli
eas login
eas build --platform android
eas build --platform ios
```

## Project Structure

```
altaira-mobile/
├── App.js                 # Main app with navigation
├── src/
│   ├── components/        # Reusable components
│   │   └── ProductCard.js
│   ├── context/           # React contexts
│   │   ├── AuthContext.js
│   │   └── CartContext.js
│   ├── lib/               # Utilities and data
│   │   ├── products.js
│   │   └── supabase.js
│   └── screens/           # App screens
│       ├── HomeScreen.js
│       ├── ShopScreen.js
│       ├── ProductScreen.js
│       ├── CartScreen.js
│       ├── AccountScreen.js
│       └── AuthScreen.js
├── assets/                # App assets
├── app.json               # Expo config
└── package.json
```

## Tech Stack

- React Native with Expo
- React Navigation (Bottom Tabs + Stack)
- Supabase for authentication
- Expo Image for optimized images
- AsyncStorage for session persistence
