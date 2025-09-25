import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import DonorList from './components/DonorList';
import AddDonor from './components/AddDonor';
import Login from './components/Login';

function App() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="App">
      <AppBar position="static" sx={{ backgroundColor: '#7B68EE' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            جمعية نماء الأهلية
          </Typography>
          <Button color="inherit" onClick={() => changeLanguage('ar')}>العربية</Button>
          <Button color="inherit" onClick={() => changeLanguage('en')}>English</Button>
          <Button color="inherit">{t('logout')}</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/" element={<DonorList />} />
          <Route path="/add-donor" element={<AddDonor />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;
