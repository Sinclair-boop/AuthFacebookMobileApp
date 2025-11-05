
export const services = [
  {
    id: 'momokash',
    name: 'MomoKash',
    logo: require('../assets/images/momokash_logo.png'),
    primaryColor: '#FF6B6B',
    secondaryColor: '#FFE66D',
    description: 'Mobile money service',
  },
  {
    id: 'momokash_af',
    name: 'MomoKash AF',
    logo: require('../assets/images/momokash_af_logo.png'),
    primaryColor: '#FF6B6B',
    secondaryColor: '#FFE66D',
    description: 'Mobile money service for merchants',
  }
 
];

export const getServiceById = (id) => services.find(s => s.id === id);
export const getAllServices = () => services;
export const getLogoByServiceId = (id) => {
  const service = services.find(s => s.id === id);
  return service ? service.logo : null;
}



