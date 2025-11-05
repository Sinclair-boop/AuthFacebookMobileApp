import { Ionicons } from '@expo/vector-icons'
import { StyleSheet, Text, View } from 'react-native'

const ErrorBox = ({ 
  message = "An error occurred",
  title = "Error",
  showIcon = true 
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {showIcon && (
          <Ionicons name="warning" size={20} color="#d00000" style={styles.icon} />
        )}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>
    </View>
  )
}

export default ErrorBox

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 60,
    padding: 16,
    backgroundColor: '#ffe6e6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff0000',
    marginVertical: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    marginRight: 12,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d00000',
    marginBottom: 4,
  },
  message: {
    fontSize: 14,
    color: '#d00000',
    lineHeight: 20,
  }
})