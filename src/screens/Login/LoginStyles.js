import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFF',
  },
  header: {
    marginTop: 40,
    marginBottom: 24,
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333025',
  },
  tagline: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  credentialsHint: {
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#FCCA19',
  },
  credentialsHintText: {
    fontSize: 13,
    color: '#886E00',
    textAlign: 'center',
    fontWeight: '500',
  },
  fieldGroup: {
    marginBottom: 4,
  },
  fieldError: {
    color: '#E43147',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
  passwordWrapper: {
    position: 'relative',
  },
  eyeButton: {
    position: 'absolute',
    right: 4,
    top: 38,
    zIndex: 10,
    padding: 6,
  },
  eyeIcon: {
    fontSize: 20,
  },
  errorBanner: {
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#E43147',
  },
  errorBannerText: {
    color: '#C62828',
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
  loginBtn: {
    marginTop: 24,
    backgroundColor: '#FCCA19',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 10,
  },
  loginBtnDisabled: {
    opacity: 0.6,
  },
  loginText: {
    color: '#333025',
    fontWeight: 'bold',
    fontSize: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#888',
  },
  registerLink: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '600',
  },
});
