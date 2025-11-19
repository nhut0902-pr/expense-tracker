import React from 'react';
import { StyleSheet, View, Text, Switch, ScrollView, Linking, TouchableOpacity } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';

export default function SettingsScreen() {
  const { t, language, setLanguage, theme, toggleTheme } = useLanguage();

  const handleToggleLanguage = () => {
    setLanguage(language === 'en' ? 'vi' : 'en');
  };

  const openContactLink = () => {
    Linking.openURL('https://crirgpq6pamz.trickle.host/');
  };

  // Get theme label for display
  const getThemeLabel = () => {
    if (theme === 'system') return t('system');
    return t(theme === 'light' ? 'light' : 'dark');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('language')}</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>{language === 'en' ? 'Tiếng Việt' : 'English'}</Text>
          <Switch
            value={language === 'vi'}
            onValueChange={handleToggleLanguage}
          />
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('theme')}</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>{getThemeLabel()}</Text>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
            <Text style={styles.themeButtonText}>
              {theme === 'system' ? t('useDeviceTheme') : 
               theme === 'light' ? t('switchToDark') : t('switchToLight')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('contact')}</Text>
        <TouchableOpacity style={styles.settingItem} onPress={openContactLink}>
          <Text style={styles.settingLabel}>{t('contactLink')}</Text>
          <Text style={styles.linkText}>🔗</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('about')}</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>{t('appName')}</Text>
          <Text>Expense Manager</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>{t('poweredBy')}</Text>
          <Text>{t('nhutCoder')}</Text>
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>{t('version')}</Text>
          <Text>1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  settingLabel: {
    fontSize: 16,
    color: '#34495e',
  },
  themeButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
  },
  themeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  linkText: {
    fontSize: 18,
  },
});