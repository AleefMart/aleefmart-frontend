import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { Link as LinkIcon } from "@mui/icons-material";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useQueryClient } from "react-query";
import usePostGenerateAffiliateLink from "api-manage/hooks/react-query/affiliate-program/usePostGenerateAffiliateLink";

const GenerateLink = ({ generateByProductId = null }) => {
  const [inputUrl, setInputUrl] = useState("");
  const { mutate, isLoading } = usePostGenerateAffiliateLink();
  const { profileInfo } = useSelector((state) => state.profileInfo);
  const queryClient = useQueryClient();

  const getProductIdFromUrl = (value) => {
    try {
      const parsedUrl = new URL(value);
      const currentOrigin =
        typeof window !== "undefined" ? window.location.origin : null;
      if (
        parsedUrl.protocol !== "https:" ||
        !currentOrigin ||
        parsedUrl.origin !== currentOrigin
      ) {
        return null;
      }
      const segments = parsedUrl.pathname.split("/").filter(Boolean);
      if (segments.length !== 2 || segments[0] !== "product") return null;
      return segments[1] || null;
    } catch (_error) {
      return null;
    }
  };

  const submitRequest = (itemId) => {
    if (!itemId || isLoading) return;
    mutate(
      { item_id: itemId },
      {
        onSuccess: () => {
          toast.success("Successfully generated link");
          setInputUrl("");
          queryClient.invalidateQueries(["affiliate-link-list"]);
        },
        onError: (error) => {
          const data = error?.response?.data;
          toast.error(
            data?.message || "Unable to generate affiliate link. Please try again."
          );
        },
      }
    );
  };

  if (!profileInfo?.pro_activated_at) return null;

  if (generateByProductId) {
    return (
      <Box>
        <Tooltip title="Generate Affiliate Link">
          <span>
            <IconButton
              onClick={(event) => {
                event.preventDefault();
                submitRequest(generateByProductId);
              }}
              color="warning"
              size="small"
              disabled={isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : <LinkIcon fontSize="small" />}
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    );
  }

  const handleGenerateLink = () => {
    const productId = getProductIdFromUrl(inputUrl.trim());
    if (!productId) {
      toast.error("Enter a valid HTTPS product URL from this AleefShop website.");
      return;
    }
    submitRequest(productId);
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Generate Affiliate Link
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}>
        <TextField
          fullWidth
          label="Enter product URL"
          variant="outlined"
          value={inputUrl}
          onChange={(event) => setInputUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleGenerateLink();
            }
          }}
        />
        <Button
          fullWidth
          variant="contained"
          color="primary"
          startIcon={<LinkIcon />}
          onClick={handleGenerateLink}
          disabled={isLoading || !inputUrl.trim()}
        >
          {isLoading ? <CircularProgress size={24} /> : "Generate Affiliate Link"}
        </Button>
      </Box>
    </Paper>
  );
};

export default GenerateLink;
