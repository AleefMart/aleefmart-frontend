import React, { useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  Box,
  Typography,
  Avatar,
  Tooltip,
} from "@mui/material";
import { Language as LanguageIcon } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const LanguageSelector = ({ 
  variant = "outlined", 
  size = "small", 
  fullWidth = false,
  showFlag = true,
  showName = true 
}) => {
  const { i18n } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);

  // Supported languages with flags and native names
  const supportedLanguages = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
    { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
    { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰' },
    { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', flag: '🇲🇾' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
    { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
  ];

  const handleLanguageChange = (event) => {
    const newLanguage = event.target.value;
    setSelectedLanguage(newLanguage);
    
    // Change i18n language
    i18n.changeLanguage(newLanguage);
    
    // Store in localStorage
    localStorage.setItem('selectedLanguage', newLanguage);
    
    // Update document direction for RTL languages
    const rtlLanguages = ['ar', 'ur'];
    document.dir = rtlLanguages.includes(newLanguage) ? 'rtl' : 'ltr';
    
    // Dispatch custom event for other components to listen
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { language: newLanguage } 
    }));
  };

  const getCurrentLanguage = () => {
    return supportedLanguages.find(lang => lang.code === selectedLanguage) || supportedLanguages[0];
  };

  const currentLang = getCurrentLanguage();

  return (
    <FormControl 
      variant={variant} 
      size={size} 
      fullWidth={fullWidth}
    >
      <Select
        value={selectedLanguage}
        onChange={handleLanguageChange}
        displayEmpty
        renderValue={(selected) => {
          const lang = supportedLanguages.find(l => l.code === selected);
          if (!lang) return null;
          
          return (
            <Box display="flex" alignItems="center" gap={1}>
              {showFlag && (
                <Avatar sx={{ width: 20, height: 20, fontSize: '12px' }}>
                  {lang.flag}
                </Avatar>
              )}
              {showName && (
                <Typography variant="body2" fontWeight="500">
                  {lang.nativeName}
                </Typography>
              )}
            </Box>
          );
        }}
        sx={{
          minWidth: 120,
          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            gap: 1,
          },
        }}
      >
        {supportedLanguages.map((language) => (
          <MenuItem key={language.code} value={language.code}>
            <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
              <Box display="flex" alignItems="center" gap={1}>
                <Avatar sx={{ width: 24, height: 24, fontSize: '14px' }}>
                  {language.flag}
                </Avatar>
                <Box>
                  <Typography variant="body2" fontWeight="500">
                    {language.nativeName}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {language.name}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default LanguageSelector;