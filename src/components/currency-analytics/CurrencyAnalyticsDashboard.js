import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
  Alert,
  FormControl,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  CurrencyExchange,
  Analytics,
  Timeline,
  Warning,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ApiClient from "../../api-manage/ApiClient";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const CurrencyAnalyticsDashboard = ({ adminView = false }) => {
  const { t } = useTranslation();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState(30);

  useEffect(() => {
    fetchAnalytics();
  }, [selectedPeriod]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await ApiClient.get(`/api/v1/currencies/analytics?days=${selectedPeriod}`);
      setAnalytics(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || t("Failed to fetch analytics"));
    } finally {
      setLoading(false);
    }
  };

  const getVolatilityColor = (score) => {
    if (score < 1) return "success";
    if (score < 3) return "warning";
    return "error";
  };

  const getVolatilityLabel = (score) => {
    if (score < 1) return t("Low");
    if (score < 3) return t("Medium");
    return t("High");
  };

  const getTrendIcon = (changePercent) => {
    if (changePercent > 0) return <TrendingUp color="success" />;
    if (changePercent < 0) return <TrendingDown color="error" />;
    return <TrendingUp color="disabled" />;
  };

  const formatPercentage = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const createChartData = (trends, currencyCode) => {
    if (!trends || trends.length === 0) return null;

    return {
      labels: trends.map(trend => new Date(trend.date).toLocaleDateString()),
      datasets: [
        {
          label: `${currencyCode} Exchange Rate`,
          data: trends.map(trend => trend.avg_rate),
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          tension: 0.1,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: t('Exchange Rate Trends'),
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!analytics) {
    return (
      <Alert severity="info" sx={{ m: 2 }}>
        {t("No analytics data available")}
      </Alert>
    );
  }

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" gutterBottom>
          <Analytics sx={{ mr: 1, verticalAlign: 'middle' }} />
          {t("Currency Analytics")}
        </Typography>
        
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <Select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <MenuItem value={7}>{t("7 Days")}</MenuItem>
            <MenuItem value={30}>{t("30 Days")}</MenuItem>
            <MenuItem value={90}>{t("90 Days")}</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Overview Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <CurrencyExchange color="primary" />
                <Typography variant="h6">{analytics.overview.total_currencies}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {t("Total Currencies")}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <TrendingUp color="success" />
                <Typography variant="h6">{analytics.overview.active_currencies}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {t("Active Currencies")}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                {analytics.overview.default_currency?.currency_code}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t("Default Currency")}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                {t("Last Update")}
              </Typography>
              <Typography variant="body2">
                {analytics.overview.last_rate_update 
                  ? new Date(analytics.overview.last_rate_update).toLocaleString()
                  : t("Never")
                }
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Performance Table */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            <Timeline sx={{ mr: 1, verticalAlign: 'middle' }} />
            {t("Currency Performance")} ({selectedPeriod} {t("days")})
          </Typography>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t("Currency")}</TableCell>
                  <TableCell align="right">{t("Current Rate")}</TableCell>
                  <TableCell align="right">{t("Change")}</TableCell>
                  <TableCell align="right">{t("High/Low")}</TableCell>
                  <TableCell align="center">{t("Volatility")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.entries(analytics.performance || {}).map(([currencyCode, perf]) => (
                  <TableRow key={currencyCode}>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body2" fontWeight="500">
                          {currencyCode}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      {perf.current_rate.toFixed(6)}
                    </TableCell>
                    <TableCell align="right">
                      <Box display="flex" alignItems="center" justifyContent="flex-end" gap={0.5}>
                        {getTrendIcon(perf.period_change_percent)}
                        <Typography 
                          variant="body2" 
                          color={perf.period_change_percent >= 0 ? "success.main" : "error.main"}
                        >
                          {formatPercentage(perf.period_change_percent)}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">
                        {perf.highest_rate.toFixed(6)} / {perf.lowest_rate.toFixed(6)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={getVolatilityLabel(perf.volatility_score)}
                        color={getVolatilityColor(perf.volatility_score)}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Exchange Rate Trends Charts */}
      <Grid container spacing={3}>
        {Object.entries(analytics.trends || {}).slice(0, 4).map(([currencyCode, trends]) => {
          const chartData = createChartData(trends, currencyCode);
          if (!chartData) return null;

          return (
            <Grid item xs={12} md={6} key={currencyCode}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {currencyCode} {t("Trend")}
                  </Typography>
                  <Box height={300}>
                    <Line data={chartData} options={chartOptions} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Volatility Overview */}
      {analytics.volatility_scores && Object.keys(analytics.volatility_scores).length > 0 && (
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
              {t("Volatility Overview")}
            </Typography>
            
            <Grid container spacing={2}>
              {Object.entries(analytics.volatility_scores).map(([currencyCode, score]) => (
                <Grid item xs={12} sm={6} md={4} key={currencyCode}>
                  <Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography variant="body2">{currencyCode}</Typography>
                      <Chip
                        label={getVolatilityLabel(score)}
                        color={getVolatilityColor(score)}
                        size="small"
                      />
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(score * 20, 100)} // Scale for display
                      color={getVolatilityColor(score)}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {t("Score")}: {score.toFixed(2)}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default CurrencyAnalyticsDashboard;