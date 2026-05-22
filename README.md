# Food Delivery App

A React Native Expo food delivery app built with TypeScript. The project simulates a restaurant menu and cart flow using static local data, custom navigation, and a responsive UI.

## Key Features

- Expo + React Native application
- Bottom tabs with home, search, orders, and profile screens
- Drawer navigation with menu options and custom drawer content
- Static meal catalog from local data (`dummyData.ts`)
- Veg / non-veg meal badges with green/red fading backgrounds
- Cart state managed with React Context API
- Restaurant detail and cart checkout flow
- Custom Poppins font loading and splash handling
- Deep linking support for restaurant details

## Technologies

- Expo SDK 55
- React Native 0.83
- TypeScript
- React Navigation (bottom tabs, drawer, native stack)
- Expo Google Fonts
- React Native Gesture Handler
- React Native Reanimated
- React Native Safe Area Context

## Project Structure

- `App.tsx` - app entry point, font loading, navigation container, cart provider
- `index.ts` - Expo entry
- `food delivery/navigation/` - navigation setup for tabs, drawer, and home stack
- `food delivery/screens/` - screen implementations for home, cart, orders, auth, profile, settings, help
- `food delivery/context/CartContext.tsx` - cart state and helper logic
- `food delivery/services/dummyData.ts` - static list of food items used in the app
- `food delivery/constants/colors.ts` - app color palette and theme values
- `food delivery/utils/foodHelper.ts` - meal helper utilities

## Installation

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the Expo development server:

   ```bash
   pnpm start
   ```

3. Run on a device or simulator:
   - Android: `pnpm android`
   - iOS: `pnpm ios`
   - Web: `pnpm web`

## Usage

- Browse available meals on the Home screen
- Tap a meal card to view restaurant details and add items to the cart
- Use the Orders tab to see existing orders
- Open the drawer to access settings, help, and extra menu options
- The app currently uses static local meal data and does not fetch from an external API

## Notes

- Dark mode support has been removed; the app uses a single light theme.
- The meal list is defined locally in `food delivery/services/dummyData.ts`.
- The app is optimized for Expo development and can be launched directly with `pnpm start`.

## License

This project is for learning and demo purposes.
