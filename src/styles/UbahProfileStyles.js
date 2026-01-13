import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { backgroundColor: '#2E7D32', flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 12 },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: '600', marginLeft: 12 },
  // Make form area full width (no outer margins) so it looks like a full screen page
  card: { backgroundColor: '#FFF', margin: 0, borderRadius: 0, paddingVertical: 24, paddingHorizontal: 20, minHeight: '100%' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  cardTitle: { fontWeight: '600', fontSize: 14 },
  row: { paddingVertical: 12, borderBottomWidth: 0, marginBottom: 12 },
  label: { color: '#777', fontSize: 13, marginBottom: 6 },
  input: { backgroundColor: '#FAFAFA', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#EEE' },
  // Button stretches with comfortable horizontal padding from edges
  saveBtn: { marginTop: 20, backgroundColor: '#2E7D32', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginHorizontal: 0 },
  saveText: { color: '#fff', fontWeight: '700' },
});