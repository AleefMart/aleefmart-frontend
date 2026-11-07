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
    Chip,
    Link as MuiLink,
    TablePagination,
    CircularProgress,
    Paper,
} from '@mui/material';

import LoyaltyIcon from '@mui/icons-material/Loyalty';
import useGetProTransactionLists from 'api-manage/hooks/react-query/affiliate-program/useGetProTransactionLists';


const ProTransactionLists = () => {
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const { data, isLoading, isError, refetch } = useGetProTransactionLists({ page, rowsPerPage })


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
                Failed to load AleefShop transaction lists. Please try again.
            </Typography>
        );
    }

    const { data: links, meta } = data;

    return (
        <Paper elevation={3} sx={{ p: 3, width: "100%" }}>
            <Typography variant="h6" gutterBottom>
                Aleefshop Transaction List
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
                            <TableCell>Point</TableCell>
                            <TableCell>Balance</TableCell>
                            <TableCell>Type</TableCell>
                            <TableCell>Order Invoice</TableCell>
                            <TableCell>Created At</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {links.map((link) => (
                            <TableRow key={link.transaction_id} hover>

                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: link?.status == 1 ? "tomato" : "" }}>
                                        {link?.debit > 0 ? "-" : "+"} {link?.credit}
                                    </Box>
                                </TableCell>

                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                                        {link.balance}
                                    </Box>
                                </TableCell>

                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                                        {link.transaction_type}
                                    </Box>
                                </TableCell>

                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <LoyaltyIcon color="action" fontSize="small" />
                                        {link.order_id}
                                    </Box>
                                </TableCell>


                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                                        {link.created_at}
                                    </Box>
                                </TableCell>


                                <TableCell>
                                    <Chip
                                        label={link.status === 1 ? 'Credited' : 'Pending'}
                                        color={link.status === 1 ? 'success' : 'warning'}
                                        size="small"
                                        variant="outlined"
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default ProTransactionLists;