import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 12,
  },

  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F97316",
    alignItems: "center",
    justifyContent: "center",
  },

  imageWrapper: {
    backgroundColor: "#fff",
    paddingVertical: 20,
    alignItems: "center",
  },

  productImage: {
    width: 220,
    height: 220,
  },

  contentCard: {
    backgroundColor: "#fff",
    marginTop: 8,
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  productName: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },

  productWeight: {
    fontSize: 13,
    color: "#6B7280",
  },

  shippingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  shippingTitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },

  shippingSubtitle: {
    fontSize: 13,
    color: '#374151',
  },

  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#F97316",
    marginVertical: 12,
  },

  description: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 22,
  },

bottomBar: {
  flexDirection: "row",
  alignItems: "center",
  padding: 16,
  backgroundColor: "#fff",
  borderTopWidth: 1,
  borderColor: "#E5E7EB",
},

addCartButtonFull: {
  flex: 1,
  backgroundColor: "#FFA500",
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: "center",
  flexDirection: 'row',
  justifyContent: 'center',
  marginRight: 12,
},

iconButton: {
  width: 48,
  height: 48,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#F97316',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#fff',
},

favorited: {
  backgroundColor: '#F97316',
  borderColor: '#F97316',
},

buttonText: {
  color: "#fff",
  fontSize: 12,
  fontWeight: "600",
},

});
