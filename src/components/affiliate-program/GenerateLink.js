import { Grid, Paper, TextField, Typography, Button, IconButton, Tooltip, CircularProgress } from '@mui/material'
import { Box, Stack } from '@mui/system';
import React, { useState } from 'react'
import {
    Link as LinkIcon,
    Visibility as EyeIcon,
    AttachMoney as MoneyIcon,
    MoreHoriz as DetailsIcon
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import useGetAffiliateLinkList from 'api-manage/hooks/react-query/affiliate-program/useGetAffiliateLinkList';
import usePostGenerateAffiliateLink from 'api-manage/hooks/react-query/affiliate-program/usePostGenerateAffiliateLink';
import useGetProfile from 'api-manage/hooks/react-query/profile/useGetProfile';
import { useSelector } from 'react-redux';
import { useQueryClient } from 'react-query';

const GenerateLink = ({ generateByProductId = null }) => {
    const [inputUrl, setInputUrl] = useState('');
    const [productId, setProductId] = useState(generateByProductId);

    const { mutate, isLoading } = usePostGenerateAffiliateLink();
    const { profileInfo } = useSelector((state) => state.profileInfo);
    const queryClient = useQueryClient();

    const { refetch } =
        useGetAffiliateLinkList({ offset: 1 });

    const validateUrl = (url) => {
        try {
            const parsedUrl = new URL(url);
            const pathSegments = parsedUrl.pathname.split('/').filter(Boolean);
            if (pathSegments[0] === 'product' && pathSegments[1]) {
                return true;
            }
            return false;
        } catch (e) {
            console.log(e);
            return false; 
        }
    };

    const getSlugFromUrl = (url) => {
        const parsedUrl = new URL(url);
        const segments = parsedUrl.pathname.split('/');
        return segments[2];
    };


    const onErrorResponse = (error) => {
        let data = error?.response?.data;

        if (data.error) {
            toast.error(data.message);
        } else {
            toast.error("Something went wrong on server");
        }

    };

    const handleGenerateLink = () => {
        if (!validateUrl(inputUrl)) {
            toast.error('Invalid URL. Please enter a valid product URL.');
            return;
        }
        const slug = getSlugFromUrl(inputUrl);
        if (!slug) {
            toast.error('Invalid Slug. Please enter a valid product URL.');
            return;
        }
        submitRequest(slug);

    }

    const submitRequest = (itemValue) => {
        mutate({ item_id: itemValue }, {
            onSuccess: (response) => {
                toast.success('Successfully generated link');
                setInputUrl("");
                if (!generateByProductId) {
                    queryClient.invalidateQueries(["affiliate-link-list"]);
                }
            },
            onError: onErrorResponse,
        });

    }

    if (!profileInfo || !profileInfo?.pro_activated_at) {
        return <></>;
    }

    if (generateByProductId) {
        return <Box
        >
            <Tooltip title="Generate Affiliate Link">
                <IconButton
                    onClick={(event) => { event.preventDefault(); submitRequest(generateByProductId) }}
                    color="warning"
                    size="small"
                    disabled={isLoading}
                >
                    {isLoading ? <CircularProgress size={24} /> : <LinkIcon fontSize="small" />}
                </IconButton>
            </Tooltip>
        </Box>
    }
    return (

        <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
                Generate Affiliate Link
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
                <TextField
                    fullWidth
                    label="Enter product URL"
                    variant="outlined"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                />
                <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    startIcon={<LinkIcon />}
                    onClick={(handleGenerateLink)}
                    disabled={isLoading}
                >
                    {isLoading ? <CircularProgress size={24} /> : 'Generate Affiliate Link'}
                </Button>
            </Box>
        </Paper>

    );
}

export default GenerateLink