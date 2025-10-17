/**
 * Feature Flag Context
 * Provides feature flag functionality across the application
 */

import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { FEATURES, isFeatureEnabled as checkFeature } from '../config';

const FeatureFlagContext = createContext();

export const FeatureFlagProvider = ({ children, initialFlags = {} }) => {
  const [features, setFeatures] = useState({ ...FEATURES, ...initialFlags });

  // Load feature flags from API or local storage
  useEffect(() => {
    const loadFeatureFlags = async () => {
      try {
        // Try to load from localStorage first
        const storedFlags = localStorage.getItem('featureFlags');
        if (storedFlags) {
          const parsedFlags = JSON.parse(storedFlags);
          setFeatures((prev) => ({ ...prev, ...parsedFlags }));
        }

        // TODO: Fetch from API if needed
        // const response = await fetchFeatureFlags();
        // setFeatures((prev) => ({ ...prev, ...response.data }));
      } catch (error) {
        console.error('Failed to load feature flags:', error);
      }
    };

    loadFeatureFlags();
  }, []);

  // Save to localStorage whenever features change
  useEffect(() => {
    try {
      localStorage.setItem('featureFlags', JSON.stringify(features));
    } catch (error) {
      console.error('Failed to save feature flags:', error);
    }
  }, [features]);

  const isFeatureEnabled = (featureName) => {
    return features[featureName] === true;
  };

  const enableFeature = (featureName) => {
    setFeatures((prev) => ({ ...prev, [featureName]: true }));
  };

  const disableFeature = (featureName) => {
    setFeatures((prev) => ({ ...prev, [featureName]: false }));
  };

  const toggleFeature = (featureName) => {
    setFeatures((prev) => ({ ...prev, [featureName]: !prev[featureName] }));
  };

  const getEnabledFeatures = () => {
    return Object.entries(features)
      .filter(([_, enabled]) => enabled === true)
      .map(([feature]) => feature);
  };

  const value = useMemo(
    () => ({
      features,
      isFeatureEnabled,
      enableFeature,
      disableFeature,
      toggleFeature,
      getEnabledFeatures,
    }),
    [features]
  );

  return (
    <FeatureFlagContext.Provider value={value}>
      {children}
    </FeatureFlagContext.Provider>
  );
};

// Hook to use feature flags
export const useFeatureFlag = (featureName) => {
  const context = useContext(FeatureFlagContext);
  if (!context) {
    throw new Error('useFeatureFlag must be used within FeatureFlagProvider');
  }
  return context.isFeatureEnabled(featureName);
};

// Hook to access all feature flag methods
export const useFeatureFlags = () => {
  const context = useContext(FeatureFlagContext);
  if (!context) {
    throw new Error('useFeatureFlags must be used within FeatureFlagProvider');
  }
  return context;
};

// HOC to conditionally render based on feature flag
export const withFeatureFlag = (featureName, fallback = null) => (Component) => {
  return (props) => {
    const isEnabled = useFeatureFlag(featureName);
    
    if (!isEnabled) {
      return fallback;
    }
    
    return <Component {...props} />;
  };
};

export default FeatureFlagContext;

