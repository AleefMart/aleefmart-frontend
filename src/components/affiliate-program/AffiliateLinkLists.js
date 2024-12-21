import React, { useState } from 'react';
import {
    Box,
    Typography,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    IconButton,
    Chip,
    Link as MuiLink,
    TablePagination,
    CircularProgress,
    Paper,
    Button,
    Tooltip
} from '@mui/material';
import {
    Link as LinkIcon,
    Visibility as EyeIcon,
    AttachMoney as MoneyIcon,
    MoreHoriz as DetailsIcon,
    ShoppingCart,
    Wallet,
} from '@mui/icons-material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LoyaltyIcon from '@mui/icons-material/Loyalty';
import useGetAffiliateLinkList from 'api-manage/hooks/react-query/affiliate-program/useGetAffiliateLinkList';
import toast from 'react-hot-toast';
import MainApi from 'api-manage/MainApi';


const AffiliateLinkLists = () => {
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const { data, isLoading, isError, refetch } = useGetAffiliateLinkList({ page, rowsPerPage })

    const toggleLinkStatus = async (id) => {
        try {
            await MainApi.post(`/api/v1/customer/affiliate/link/${id}/update`); // Adjust endpoint as necessary
            toast.success('Successfully Updated');
            refetch(); // Refresh the table data after status update
        } catch (error) {
            toast.error('Failed to update status. Please try again.');
        }
    };


    const copyToClipboard = (link) => {
        navigator.clipboard.writeText(link);
        toast.success('Copied Link, share and Earn point 🙂!!')
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage + 1);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(1);
    };

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Typography color="error" sx={{ textAlign: 'center', mt: 4 }}>
                Failed to load affiliate links. Please try again.
            </Typography>
        );
    }

    const { data: links, meta } = data;

    return (
        <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
                Affiliate Links
            </Typography>
            <TablePagination
                component="div"
                count={meta.total}
                rowsPerPage={rowsPerPage}
                page={meta.current_page - 1} // Zero-based index
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Thumbnail</TableCell>
                            <TableCell>Link</TableCell>
                            <TableCell>Views</TableCell>
                            <TableCell>Orders</TableCell>
                            <TableCell>Points</TableCell>
                            <TableCell>Commission</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {links.map((link) => (
                            <TableRow key={link.code} hover>
                                <TableCell>
                                    <img
                                        src={link.item.image_full_url}
                                        alt={link.item.name}
                                        style={{
                                            width: 64,
                                            height: 64,
                                            objectFit: 'cover',
                                            borderRadius: 8,
                                        }}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <MuiLink
                                            href={link.original_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            color="primary"
                                            underline="hover"
                                            sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}
                                        >
                                            {link.original_url}
                                        </MuiLink>
                                        <Tooltip title="Copy link">
                                            <IconButton onClick={() => copyToClipboard(link.original_url)} size="small">
                                                <ContentCopyIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <EyeIcon color="action" fontSize="small" />
                                        {link.total_view}
                                    </Box>
                                </TableCell>


                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Wallet color="action" fontSize="small" />
                                        {link.total_order}
                                    </Box>
                                </TableCell>

                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <LoyaltyIcon color="action" fontSize="small" />
                                        {link.total_point}
                                    </Box>
                                </TableCell>

                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <MoneyIcon color="success" fontSize="small" />
                                        {link.commission_rate} {link.commission_type == "discount" && "%"}
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={link.status === 1 ? 'Active' : 'Pause'}
                                        color={link.status === 1 ? 'success' : 'warning'}
                                        size="small"
                                        variant="outlined"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            onClick={() => toggleLinkStatus(link.code)}
                                        >
                                            {link.status === 1 ? 'Pause' : 'Activate'}
                                        </Button>

                                    </Box>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default AffiliateLinkLists;