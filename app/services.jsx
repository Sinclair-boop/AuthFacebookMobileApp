import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ErrorBox from '../src/components/ErrorBox';
import ServiceCard from '../src/components/ServiceCard';
import { getLogoByServiceId } from '../src/configs/mappings';
import { colors } from '../src/configs/theme';
import { useLanguage } from '../src/context/LanguageContext';

const ServiceScreen = () => {
  const { t } = useLanguage();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch');
        // const data = await response.json();
        const data = [{
            id: 'momokash',
            name: 'Momokash',
            descriptionEn: 'Instant digital loans with AI-powered approval. Get funded in minutes, not days! 🚀',
            descriptionFr: 'Prêts numériques instantanés avec approbation IA. Obtenez un financement en minutes, pas en jours ! 🚀',
            linked: false,
            active: true,
          },
          {
            id: 'momokash_af',
            name: 'Momokash Agent Financing',
            descriptionEn: 'Instant digital loans fpr merchants. Get funded in minutes, not days! 🚀',
            descriptionFr: 'Prêts numériques instantanés pour Merchant. Obtenez un financement en minutes, pas en jours ! 🚀',
            linked: true,
            active: false,
        }];
        // Transform the data to match our service structure
        const transformedServices = data.map((item, index) => ({
          id: item.id,
          name: item.name || `Service ${index + 1}`,
          description: t.locale === 'en' ? item.descriptionEn: item.descriptionFr || 'No description available',
          linked: item.linked || false,
          active: item.active || false,
          image: getLogoByServiceId(item.id),
        }));
        setServices(transformedServices);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);


  const handleServicePress = (service) => {
    if(service.active){
        if(service.id == 'momokash' || service.id == 'momokash_af'){
            router.push(`momokash/${service.id}`)
        }else{
            router.push(`${service.id}`);
        }
       
    }else{
        Alert.alert(t('error.comingSoonTitle'), "error.comingSoonDesc");
    }
  };

  // Function to render services in two columns
  const renderServicesGrid = () => {
    const rows = [];
    for (let i = 0; i < services.length; i += 2) {
      const service1 = services[i];
      const service2 = services[i + 1];
      
      rows.push(
        <View key={i} style={styles.servicesRow}>
          <ServiceCard  service={service1} onPress={handleServicePress} />
          {service2 ? (
            <ServiceCard service={service2} onPress={handleServicePress} />
          ) : (
            <View style={styles.emptyItem} />
          )}
        </View>
      );
    }
    return rows;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('auth.welcomeTitle')}</Text>
        </View>
        
        <View style={styles.logoContainer}>
          <Image 
            source={require('../src/assets/images/servicesImage.png')} 
            style={styles.serviceImage} 
            resizeMode="contain"
          />
        </View>
        
        <Text style={styles.welcomeMessage}>
          {t('service.description')}
        </Text>

        {error ? (
          <ErrorBox message={t('error.loadingServices')} />
        ) : (
          <View>
            {renderServicesGrid()}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

// Service Item Component


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  emptyItem: {
    flex: 1,
    marginHorizontal: 4,
  },
  scrollContent: {
    padding: 10,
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
  },
   servicesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
   welcomeMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
    paddingHorizontal: 16,
  },
});

export default ServiceScreen;