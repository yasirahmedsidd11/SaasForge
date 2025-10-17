/**
 * useTheme Hook
 * Custom hook for theme management
 */

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTheme, toggleTheme } from '../redux';

export const useTheme = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  /**
   * Change theme
   */
  const changeTheme = (newTheme) => {
    dispatch(setTheme(newTheme));
  };

  /**
   * Toggle between light and dark
   */
  const toggle = () => {
    dispatch(toggleTheme());
  };

  /**
   * Check if dark mode is active
   */
  const isDarkMode = theme === 'dark';

  return {
    theme,
    changeTheme,
    toggleTheme: toggle,
    isDarkMode,
  };
};

export default useTheme;

