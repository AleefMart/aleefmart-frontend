import { AppBarStyle } from "./NavBar.style";

import {
	Card,
	NoSsr,
	useMediaQuery,
	useScrollTrigger,
	useTheme,
} from "@mui/material";
import { Box } from "@mui/system";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useGetCurrencies from "api-manage/hooks/react-query/useGetCurrencies";
import { useGetCurrentCountry } from "api-manage/hooks/react-query/useGetCountries";
import { setCurrencies, setSelectedCountry } from "redux/slices/configData";
import SecondNavBar from "./second-navbar/SecondNavbar";
import TopNavBar from "./top-navbar/TopNavBar";

const HeaderComponent = () => {
	const dispatch = useDispatch();
	const { configData, currencies, selectedCountry } = useSelector((state) => state.configData);
	const { data: currencyData, refetch: currencyRefetch } = useGetCurrencies();
	const { data: currentCountryData } = useGetCurrentCountry();
	const theme = useTheme();
	const isSmall = useMediaQuery(theme.breakpoints.down("md"));
	const scrolling = useScrollTrigger();
	let token = undefined;
	let location = undefined;
	if (typeof window !== "undefined") {
		location = localStorage.getItem("location");
		token = localStorage.getItem("token");
	}
	useEffect(() => {
		if (!currencies?.length) {
			console.log('📊 Currencies not loaded, fetching...');
			currencyRefetch();
		} else {
			console.log('✅ Currencies already loaded:', currencies.length, 'currencies');
		}
	}, [currencyRefetch, currencies?.length]);
	useEffect(() => {
		if (currencyData) {
			console.log('💱 Currency data received from API:', currencyData);
			dispatch(setCurrencies(currencyData));
			
			// Update selected country with exchange rate if it doesn't have one
			if (selectedCountry && !selectedCountry.exchange_rate && currencyData.length > 0) {
				const currencyInfo = currencyData.find(c => c.currency_code === selectedCountry.currency_code);
				if (currencyInfo && currencyInfo.exchange_rate) {
					console.log('🔄 Updating selected country with exchange rate:', currencyInfo.exchange_rate);
					const updatedCountry = {
						...selectedCountry,
						exchange_rate: currencyInfo.exchange_rate
					};
					dispatch(setSelectedCountry(updatedCountry));
					localStorage.setItem('selected_country', JSON.stringify(updatedCountry));
				}
			}
		}
	}, [currencyData, dispatch, selectedCountry]);

	// Initialize selected country from API or localStorage or auto-detect
	useEffect(() => {
		if (currentCountryData && !selectedCountry) {
			dispatch(setSelectedCountry(currentCountryData));
			localStorage.setItem('selected_country', JSON.stringify(currentCountryData));
		} else if (!selectedCountry) {
			// Try to load from localStorage
			const storedCountry = localStorage.getItem('selected_country');
			if (storedCountry) {
				try {
					dispatch(setSelectedCountry(JSON.parse(storedCountry)));
				} catch (e) {
					console.error('Failed to parse stored country:', e);
				}
			}
			// Note: Auto-detection is handled in CountrySelector component
		}
	}, [currentCountryData, selectedCountry, dispatch]);

	return (
		<AppBarStyle
			scrolling={location || token ? scrolling : false}
			isSmall={isSmall}
		>
			<Box>
				<NoSsr>
					{(location || token) && (
						<Card
							sx={{
								boxShadow: "none",
							}}
						>
							<TopNavBar configData={configData} />
						</Card>
					)}
					<SecondNavBar configData={configData} />
				</NoSsr>
			</Box>
		</AppBarStyle>
	);
};

export default HeaderComponent;
