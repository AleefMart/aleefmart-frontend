import usFlag from "./assets/us.svg";
import arabicFlag from "./assets/arabic-flag-svg.svg";
export const languageList = [
  {
    languageName: "English",
    languageCode: "en",
    countryCode: "US",
    countryFlag: usFlag.src,
  },
  // {
  //   languageName: "Spanish",
  //   languageCode: "es",
  //   countryCode: "es",
  //   countryFlag: spain.src,
  // },
  {
    languageName: "Arabic",
    languageCode: "ar",
    countryCode: "SA",
    countryFlag: arabicFlag.src,
  },
  // Bengali is hidden until src/language/bn.js contains real Bengali translations.
  // {
  //   languageName: "Bengali",
  //   languageCode: "bn",
  //   countryCode: "BD",
  //   countryFlag: bangladesh.src,
  // },
];
