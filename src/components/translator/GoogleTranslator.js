import React, { useEffect, useState } from "react";
import {
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  Select,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Translate as TranslateIcon,
  Close as CloseIcon,
  Language as LanguageIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const GoogleTranslator = ({ 
  showFloatingButton = true,
  position = "bottom-right",
  autoDetect = true 
}) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isTranslatorLoaded, setIsTranslatorLoaded] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('auto');
  const [isTranslating, setIsTranslating] = useState(false);

  // Supported languages for Google Translate
  const supportedLanguages = [
    { code: 'auto', name: 'Auto Detect' },
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh', name: 'Chinese (Simplified)' },
    { code: 'zh-TW', name: 'Chinese (Traditional)' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'ur', name: 'Urdu' },
    { code: 'th', name: 'Thai' },
    { code: 'vi', name: 'Vietnamese' },
    { code: 'id', name: 'Indonesian' },
    { code: 'ms', name: 'Malay' },
    { code: 'tl', name: 'Filipino' },
    { code: 'tr', name: 'Turkish' },
    { code: 'pl', name: 'Polish' },
    { code: 'nl', name: 'Dutch' },
    { code: 'sv', name: 'Swedish' },
    { code: 'da', name: 'Danish' },
    { code: 'no', name: 'Norwegian' },
    { code: 'fi', name: 'Finnish' },
    { code: 'he', name: 'Hebrew' },
    { code: 'fa', name: 'Persian' },
  ];

  // Load Google Translate script
  useEffect(() => {
    if (!window.google?.translate) {
      const script = document.createElement('script');
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.head.appendChild(script);

      // Initialize Google Translate
      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'auto',
            includedLanguages: supportedLanguages.map(lang => lang.code).join(','),
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element'
        );
        setIsTranslatorLoaded(true);
      };

      return () => {
        document.head.removeChild(script);
        delete window.googleTranslateElementInit;
      };
    } else {
      setIsTranslatorLoaded(true);
    }
  }, []);

  // Auto-detect user's preferred language
  useEffect(() => {
    if (autoDetect && isTranslatorLoaded) {
      const browserLang = navigator.language.split('-')[0];
      const supportedLang = supportedLanguages.find(lang => lang.code === browserLang);
      if (supportedLang && supportedLang.code !== i18n.language) {
        setSelectedLanguage(supportedLang.code);
      }
    }
  }, [autoDetect, isTranslatorLoaded, i18n.language]);

  const handleTranslate = () => {
    if (!isTranslatorLoaded || !window.google?.translate) {
      console.error('Google Translate not loaded');
      return;
    }

    setIsTranslating(true);

    try {
      // Get the Google Translate widget
      const translateElement = document.querySelector('#google_translate_element select');
      
      if (translateElement) {
        // Set the target language
        const targetLang = selectedLanguage === 'auto' ? 'en' : selectedLanguage;
        translateElement.value = targetLang;
        
        // Trigger the translation
        const event = new Event('change', { bubbles: true });
        translateElement.dispatchEvent(event);
        
        // Close the dialog
        setIsOpen(false);
        
        // Show success message
        setTimeout(() => {
          setIsTranslating(false);
        }, 2000);
      } else {
        console.error('Google Translate element not found');
        setIsTranslating(false);
      }
    } catch (error) {
      console.error('Translation error:', error);
      setIsTranslating(false);
    }
  };

  const handleResetTranslation = () => {
    if (window.google?.translate) {
      // Reset to original language
      const translateElement = document.querySelector('#google_translate_element select');
      if (translateElement) {
        translateElement.value = '';
        const event = new Event('change', { bubbles: true });
        translateElement.dispatchEvent(event);
      }
    }
    setIsOpen(false);
  };

  const getFloatingButtonPosition = () => {
    const positions = {
      'bottom-right': { bottom: 20, right: 20 },
      'bottom-left': { bottom: 20, left: 20 },
      'top-right': { top: 20, right: 20 },
      'top-left': { top: 20, left: 20 },
    };
    return positions[position] || positions['bottom-right'];
  };

  return (
    <>
      {/* Hidden Google Translate Element */}
      <div id="google_translate_element" style={{ display: 'none' }}></div>

      {/* Floating Translate Button */}
      {showFloatingButton && (
        <Fab
          color="primary"
          aria-label="translate"
          onClick={() => setIsOpen(true)}
          sx={{
            position: 'fixed',
            ...getFloatingButtonPosition(),
            zIndex: 1000,
          }}
        >
          <TranslateIcon />
        </Fab>
      )}

      {/* Translation Dialog */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={1}>
              <LanguageIcon color="primary" />
              <Typography variant="h6">
                {t("Page Translator")}
              </Typography>
            </Box>
            <IconButton onClick={() => setIsOpen(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t("Select a language to translate this page")}
            </Typography>

            <FormControl fullWidth margin="normal">
              <Select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                displayEmpty
              >
                {supportedLanguages.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {!isTranslatorLoaded && (
              <Box display="flex" alignItems="center" gap={1} mt={2}>
                <Typography variant="body2" color="text.secondary">
                  {t("Loading translator...")}
                </Typography>
              </Box>
            )}

            <Typography variant="caption" color="text.secondary" display="block" mt={2}>
              {t("Powered by Google Translate. Translation quality may vary.")}
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleResetTranslation}>
            {t("Reset to Original")}
          </Button>
          <Button
            onClick={handleTranslate}
            variant="contained"
            disabled={!isTranslatorLoaded || isTranslating || selectedLanguage === 'auto'}
          >
            {isTranslating ? t("Translating...") : t("Translate Page")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default GoogleTranslator;