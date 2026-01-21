import React from "react";
import GoogleTranslator from "./GoogleTranslator";

const TranslatorProvider = ({ 
  children, 
  enableTranslator = true,
  floatingButton = true,
  position = "bottom-right",
  autoDetect = true 
}) => {
  return (
    <>
      {children}
      {enableTranslator && (
        <GoogleTranslator
          showFloatingButton={floatingButton}
          position={position}
          autoDetect={autoDetect}
        />
      )}
    </>
  );
};

export default TranslatorProvider;