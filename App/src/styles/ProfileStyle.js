import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  bio: {
    fontSize: 14,
    color: '#555',
  },
  addButton: {
  backgroundColor: '#007BFF',
  paddingVertical: 10,
  paddingHorizontal: 15,
  borderRadius: 8,
  marginBottom: 15,
  alignItems: 'center',
},
addButtonText: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16,
},
headerContainer: {
  backgroundColor: '#0d41ecff', // bleu clair santé
  paddingVertical: 20,
  paddingHorizontal: 15,
  borderBottomLeftRadius: 20,
  borderBottomRightRadius: 20,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.1,
  shadowRadius: 5,
  elevation: 4,
  marginBottom:10,
},

queueHeader: {
  alignItems: 'center',
},

queueTitle: {
  fontSize: 24,
  fontWeight: '700',
  color: '#edededff', // bleu santé
  textAlign: 'center',
},


});

