import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getServiceById } from '../../../src/configs/mappings';
import { colors } from "../../../src/configs/theme";
import { useLanguage } from "../../../src/context/LanguageContext";

let color = colors.primary;
const index = () => {
 const serviceId = useLocalSearchParams().id;
 console.log(serviceId);
  if (serviceId != 'momokash' && serviceId != 'momokash_af') return null;
  const service = getServiceById(serviceId);
  color = service.primaryColor;

  const { t } = useLanguage();
  
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

   useEffect(() => {
      const fetchAccounts = async () => {
        try {
          const response = await fetch('https://jsonplaceholder.typicode.com/users');
          if (!response.ok) throw new Error('Failed to fetch');
          // const data = await response.json();
          const data = [{
              id: 'account1',
              msidn: '237672084416',
            },
            {
              id: 'account1',
              msidn: '237672084416',
          }];
          
          setAccounts(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
  
      fetchAccounts();
    }, []);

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

       {/* Header */}
        <View style={styles.header}>
          <Image source={service.logo}/>
        </View>

        <Text style={styles.sectionTitle}>
          {t('momokash.chooseAccount')}
        </Text>
        <View style={{display:'flex',justifyContent:'flex-end',flexDirection:'row',marginVertical: 20}}>
          <TouchableOpacity
            style={styles.noAccountButton}
            activeOpacity={0.7}
          >
            <Ionicons name="add" size={20} color="#FFFFFF" />
            <Text style={styles.noAccountText}>
              {t('momokash.mapAccount')}
            </Text>
          </TouchableOpacity>
        </View>

        
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
       
        {error ? (
          <ErrorBox message={t('error.loadingAccounts')} />
        ) : (
          <View style={styles.cardsContainer}>
          {accounts.map((account) => (
            <View style={styles.box}>
               <Ionicons name="call" size={20} color={service.primaryColor} />
               <Text>{account.msidn}</Text>
            </View>
            
          ))}
        </View>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({
 container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#FFFFFF',
  },
 box: {
  flex: 1,
  flexDirection: 'row',
  gap: 4,
  paddingVertical: 20,
  borderBottomColor: '#b9b6b6ff',
  borderBottomWidth: 1
}
,
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    padding: 10,
  },
  header: {
    alignItems: 'center',
   
  }
  ,noAccountButton: {
    display: 'flex',
    flexDirection: 'row',
    width: 'fit-content',
    gap:2,
    padding: 8,
    backgroundColor: color,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 32,
  },
  noAccountText: {
    fontSize: 12,
    fontWeight: '600',
    color:  '#FFFFFF',
  }
})