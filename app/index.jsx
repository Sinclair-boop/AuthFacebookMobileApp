import { router } from 'expo-router';
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // ✅ correct
import AuthMethodCard from '../src/components/AuthMethodCard';
import { LOGIN_OPTIONS } from '../src/configs/constants';
import { colors } from '../src/configs/theme';
import { useLanguage } from '../src/context/LanguageContext';


const LoginScreen = ({ navigation }) => {
  const { t } = useLanguage();
 

  const handleAuthMethodPress = (method) => {
    console.log('Selected auth method:', method.id);
    
  
    switch (method.id) {
      case 'whatsapp':
        handleWhatsAppLogin();
        break;
      case 'linkedin':
        handleLinkedInLogin();
        break;
      case 'facebook':
        handleFacebookLogin();
        break;
      default:
        break;
    }
  };

  const handleWhatsAppLogin = () => {
    Alert.alert(t('error.comingSoonTitle'), "error.comingSoonDesc");
  };

  const handleLinkedInLogin = () => {
     Alert.alert(t('error.comingSoonTitle'), "error.comingSoonDesc");
  };

  const handleFacebookLogin = () => {
    // Implement Facebook authentication
    console.log('Facebook login');
    router.push('services');
  };

  const handleNoAccount = () => {
    Alert.alert(t('error.comingSoonTitle'), "error.comingSoonDesc");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{t('auth.welcomeTitle')}</Text>
        </View>

        {/* Logo/Icon Section */}
        <View style={styles.logoContainer}>
          <Image source={require('../src/assets/images/logo application credix.png')} style={{width:'50%',height:'10em'}} />
        </View>

      
        <Text style={styles.welcomeMessage}>
          {t('auth.welcomeMessage')}
        </Text>

        {/* Connection Method Section */}
        <Text style={styles.sectionTitle}>
          {t('auth.chooseMethod')}
        </Text>

        {/* Auth Method Cards */}
        <View style={styles.cardsContainer}>
          {LOGIN_OPTIONS.map((method) => (
            <AuthMethodCard
              key={method.id}
              method={method}
              onPress={handleAuthMethodPress}
            />
          ))}
        </View>

        {/* No Account Button */}
        <TouchableOpacity
          style={styles.noAccountButton}
          onPress={handleNoAccount}
          activeOpacity={0.7}
        >
          <Text style={styles.noAccountText}>
            {t('auth.noAccount')}
          </Text>
        </TouchableOpacity>

      
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  }
  ,
  logoText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  welcomeMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  cardsContainer: {
    marginBottom: 24,
  },
  noAccountButton: {
    borderWidth: 2,
    borderColor:  colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 32,
  },
  noAccountText: {
    fontSize: 16,
    fontWeight: '600',
    color:  colors.primary,
  },
  
});

export default LoginScreen;






// import { useThemeColors } from "@/hooks/useThemeColors";
// import { SafeAreaView } from "react-native-safe-area-context";
// import Facebook from '../src/components/auth/Facebook';

// export default function Index() {
//   console.log('====> enter to handleLoginButtonPressed 1');

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//     {/* <View style = {[styles.header]}>
//     </View> */}
//     <Facebook/>
//     </SafeAreaView>
//   );
// }