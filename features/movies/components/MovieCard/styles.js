import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    marginBottom: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    maxHeight: 350,
    padding: 8
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    aspectRatio: "3/4",
    objectFit: "cover"
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    paddingBlock: 8,
    textAlign: "center"
  },
  year: {
    fontSize: 16
  }
});



// { marginBottom: 16, width: width || 170, backgroundColor: "#fff", borderRadius: 8, padding: 8 }