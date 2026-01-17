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
import { setCurrencies } from "redux/slices/configData";
import SecondNavBar from "./second-navbar/SecondNavbar";
import TopNavBar from "./top-navbar/TopNavBar";

const HeaderComponent = () => {
	const dispatch = useDispatch();
	const { configData, currencies } = useSelector((state) => state.configData);
	const { data: currencyData, refetch: currencyRefetch } = useGetCurrencies();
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
