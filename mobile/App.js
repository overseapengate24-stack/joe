import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0f19" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            source={require('./assets/oversea-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.brand}>OVERSEA PENGATE</Text>
          <Text style={styles.tagline}>พรีออเดอร์จีน ครบจบในแอปเดียว</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>ยอด Wallet</Text>
          <Text style={styles.cardBalance}>฿ 0.00</Text>
          <Pressable style={styles.primaryBtn} onPress={() => setCount(count + 1)}>
            <Text style={styles.primaryBtnText}>เติมเงิน</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Feature icon="📦" label="ติดตามสินค้า" />
          <Feature icon="🧾" label="ออเดอร์ล่าสุด" />
        </View>
        <View style={styles.row}>
          <Feature icon="💰" label="ประวัติเติมเงิน" />
          <Feature icon="👤" label="บัญชีของฉัน" />
        </View>

        <View style={styles.debug}>
          <Text style={styles.debugText}>
            ✨ กดปุ่มเติมเงินไปแล้ว: {count} ครั้ง
          </Text>
          <Text style={styles.debugSub}>
            (นี่คือหน้าเทสว่าแอปรันบน Android จริงได้)
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function Feature({ icon, label }) {
  return (
    <Pressable style={styles.feature}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0b0f19',
  },
  scroll: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 96,
    height: 96,
    marginBottom: 12,
  },
  brand: {
    color: '#ffd166',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 2,
  },
  tagline: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  cardLabel: {
    color: '#94a3b8',
    fontSize: 13,
  },
  cardBalance: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 16,
  },
  primaryBtn: {
    backgroundColor: '#ffd166',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#0b0f19',
    fontWeight: '700',
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  feature: {
    flex: 1,
    backgroundColor: '#111827',
    borderRadius: 14,
    paddingVertical: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  featureIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  featureLabel: {
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '600',
  },
  debug: {
    marginTop: 16,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1e293b',
    alignItems: 'center',
  },
  debugText: {
    color: '#a7f3d0',
    fontSize: 14,
    fontWeight: '600',
  },
  debugSub: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
});
