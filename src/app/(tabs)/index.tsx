
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const actions = [
  {
    title: 'Create a QR code',
    description: 'Turn any link into a QR code in seconds.',
    action: 'Create QR',
    route: '/generate' as const,
    icon: require('@/assets/images/tabIcons/scan-qr.png'),
    color: '#FEE2E2',
    accent: '#F94343',
  },
  {
    title: 'Scan a QR code',
    description: 'Use your camera to read a QR code instantly.',
    action: 'Open scanner',
    route: '/scan' as const,
    icon: require('@/assets/images/tabIcons/qr-scan.png'),
    color: '#DBEAFE',
    accent: '#208AEF',
  },
];

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.logoBadge}>
            <Image source={require('@/assets/images/tabIcons/home.png')} style={styles.logo} />
          </View>
          <Text style={styles.eyebrow}>QR TOOLKIT</Text>
          <Text style={styles.heading}>What would you like to do?</Text>
          <Text style={styles.intro}>
            Create a code to share, or scan one to see what it contains.
          </Text>
        </View>

        <View style={styles.actions}>
          {actions.map((item) => (
            <Pressable
              key={item.route}
              accessibilityRole="button"
              accessibilityLabel={item.title}
              onPress={() => router.push(item.route)}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
              <View style={[styles.iconBox, { backgroundColor: item.color }]}>
                <Image source={item.icon} style={styles.icon} />
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
                <Text style={[styles.actionText, { color: item.accent }]}>{item.action} →</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <Text style={styles.footer}>Fast, simple, and private.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, paddingHorizontal: 24, paddingBottom: 28 },
  hero: { paddingTop: 44, paddingBottom: 42 },
  logoBadge: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: '#111827' },
  logo: { width: 30, height: 30, tintColor: '#fff' },
  eyebrow: { marginTop: 24, color: '#111827', fontSize: 18, fontWeight: '800', letterSpacing: 1.2 },
  heading: { marginTop: 8, color: '#111827', fontSize: 31, fontWeight: '800', letterSpacing: -0.7 },
  intro: { marginTop: 12, color: '#64748B', fontSize: 16, lineHeight: 24 },
  actions: { gap: 16 },
  card: {
    minHeight: 160,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 22,
    padding: 20,
    backgroundColor: '#fff',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  cardPressed: { opacity: 0.78, transform: [{ scale: 0.98 }] },
  iconBox: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
  icon: { width: 30, height: 30, resizeMode: 'contain' },
  cardContent: { flex: 1, paddingTop: 2 },
  cardTitle: { color: '#111827', fontSize: 19, fontWeight: '800' },
  cardDescription: { marginTop: 7, color: '#64748B', fontSize: 14, lineHeight: 20 },
  actionText: { marginTop: 14, fontSize: 14, fontWeight: '800' },
  footer: { marginTop: 'auto', color: '#94A3B8', fontSize: 13, textAlign: 'center' },
});
