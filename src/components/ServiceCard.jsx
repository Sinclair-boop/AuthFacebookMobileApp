import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../configs/theme';



const ServiceCard = ({ service, onPress }) => {
  if (!service) return null;

  // Determine card state
  const isLinked = service.active ? service.linked : false;
  const isActive = service.active;
  const isDisabled = !isActive;

  const getCardStyle = () => {
    if (isDisabled) {
      return [styles.serviceItem, styles.disabledCard];
    }
    if (isLinked) {
      return [styles.serviceItem, styles.linkedCard, { borderColor: colors.primary }];
    }
    return styles.serviceItem;
  };

  const getTextStyle = () => {
    // if (isDisabled) return styles.disabledText;
    if (isLinked) return [styles.serviceName, { color: colors.primary }];
    return styles.serviceName;
  };

  const getDescriptionStyle = () => {
    return styles.serviceDescription;
  };

  

  return (
     <TouchableOpacity 
      style={getCardStyle()}
      onPress={() => isActive && onPress?.(service)}
      activeOpacity={isActive ? 0.7 : 1}
      disabled={!isActive}
    >
      {/* Linked Badge */}
      {isLinked && (
        <View style={[styles.linkedBadge, { backgroundColor: colors.primary }]}>
          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
        </View>
      )}

      {/* Disabled Overlay */}
      {isDisabled && (
        <>
         <View style={styles.disabledOverlay}></View>
         <View style={{width:'100%',flex:1,alignItems: 'flex-end',justifyContent:'flex-end',position:'absolute',top:2,right:2}}>
            <Ionicons name="lock-closed" size={20} color='#f1ededff' style={{backgroundColor:colors.primary,borderRadius:20,padding:3}}/>
         </View>
        
        </>
 
      )}

      <View>
        <Image source={service.image}/>
      </View>
      
      <Text style={getTextStyle()} numberOfLines={2}>
        {service.name}
      </Text>
      
      <Text style={getDescriptionStyle()} numberOfLines={3}>
        {service.description}
      </Text>

     
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  serviceItem: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 160,
    borderWidth: 1,
    borderColor: 'transparent',
    position: 'relative',
  },
  linkedCard: {
    borderWidth: 2,
    shadowColor: '#007AFF',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  disabledCard: {
   
    borderColor: '#e0e0e0',
  },
  linkedBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  disabledOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(16, 16, 16, 0.8)',
    opacity: 0.3,
    borderRadius: 12,
    justifyContent: 'start',
    alignItems: 'end',
  
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    color: '#000',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 10,
    textAlign: 'center',
    color: '#666',
    lineHeight: 14,
    marginBottom: 8,
  },
  disabledText: {
    color: '#999',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 'auto',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  }
});

export default ServiceCard;

