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
			currencyRefetch();
		}
	}, [currencyRefetch, currencies?.length]);
	useEffect(() => {
		if (currencyData) {
			dispatch(setCurrencies(currencyData));
		}
	}, [currencyData, dispatch]);

	// Initialize selected country from API or localStorage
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
		}
	}, [currentCountryData, selectedCountry, dispatch]);

	// Add hardcoded exchange rates if currencies are not loaded
	useEffect(() => {
		if (!currencies || currencies.length === 0) {
			// Hardcoded exchange rates (relative to AED = 1)
			const hardcodedCurrencies = [
				{ currency_code: 'AED', currency_symbol: 'د.إ', exchange_rate: 1, decimal_places: 2 },
				{ currency_code: 'BDT', currency_symbol: '৳', exchange_rate: 29.5, decimal_places: 2 },
				{ currency_code: 'INR', currency_symbol: '₹', exchange_rate: 22.5, decimal_places: 2 },
				{ currency_code: 'PKR', currency_symbol: '₨', exchange_rate: 75.8, decimal_places: 2 },
				{ currency_code: 'USD', currency_symbol: '$', exchange_rate: 0.27, decimal_places: 2 }
			];
			dispatch(setCurrencies(hardcodedCurrencies));
		}
	}, [currencies, dispatch]);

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
