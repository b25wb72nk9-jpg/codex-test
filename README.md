# Autómentő – React Native + Expo demó

Ez a projekt egy teljes, TypeScript alapú Expo alkalmazás, amely bemutatja az "autómentő hívása" élményt a felhasználói regisztrációtól a mentés állapotának követéséig.

## Funkciók
- Felhasználói regisztráció és adatok tárolása `AsyncStorage`-ben.
- Autólista kezelése, kedvenc autó kijelöléssel.
- GPS engedélykérés és térképes pozíció megjelenítés (`react-native-maps`).
- Mock backend szolgáltatás, amely kérést fogad és státuszt frissít.
- Letisztult UI: egységes gomb, input, státusz badge és fizetési mód választó komponensek.
- React Navigation alapú képernyőstruktúra.

## Fejlesztés indítása
```
npm install
npm run start
```

A projekt Expo Go-val futtatható iOS/Android eszközön vagy emulátoron keresztül.
