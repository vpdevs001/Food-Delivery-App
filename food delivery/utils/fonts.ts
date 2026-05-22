import * as Font from "expo-font";

export const loadFonts = async () => {
  await Font.loadAsync({
    "Poppins-Regular":
      "https://fonts.gstatic.com/s/poppins/v21/pxiEyp8kv8JnMg.ttf",
    "Poppins-Medium":
      "https://fonts.gstatic.com/s/poppins/v21/pxiByp8kv8JnMg.ttf",
    "Poppins-SemiBold":
      "https://fonts.gstatic.com/s/poppins/v21/pxiDyp8kv8JnMg.ttf",
    "Poppins-Bold":
      "https://fonts.gstatic.com/s/poppins/v21/pxiDyp8kv8JnMg.ttf",
  });
};
