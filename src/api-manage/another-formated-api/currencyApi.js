import MainApi from "../MainApi";
import {
  currencies_api,
  currency_convert_api,
  currency_preference_api,
  currency_suggest_api,
} from "../ApiRoutes";

export const CurrencyApi = {
  getCurrencies: () => MainApi.get(currencies_api),
  convertCurrency: (payload) => MainApi.post(currency_convert_api, payload),
  setCurrencyPreference: (payload) =>
    MainApi.post(currency_preference_api, payload),
  suggestCurrency: (payload) => MainApi.post(currency_suggest_api, payload),
};
