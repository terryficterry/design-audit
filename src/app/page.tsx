'use client';

import { useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Fade from '@mui/material/Fade';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import quietCommandTheme, { qc } from '@/components/shells/greenfield/quietCommandTheme';
import { MOCK_AUDITS, PrototypeAudit } from '@/prototype/data/mockData';
import AuditDashboard from '@/prototype/components/AuditDashboard';
import AuditDetail from '@/prototype/components/AuditDetail';
import AuditForm from '@/prototype/components/AuditForm';

type View = 'dashboard' | 'new-audit' | 'audit-detail';

export default function DesignAuditApp() {
  const [view, setView] = useState<View>('dashboard');
  const [audits, setAudits] = useState<PrototypeAudit[]>(MOCK_AUDITS);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const pendingCount = audits.filter(a => a.status === 'pending-review').length;

  function handleSelectAudit(id: string) {
    setSelectedId(id);
    setView('audit-detail');
  }

  function handleNewAudit() {
    setView('new-audit');
  }

  function handleSubmitAudit(audit: PrototypeAudit) {
    setAudits(prev => [audit, ...prev]);
    setSelectedId(audit.id);
    setView('audit-detail');
  }

  function handleUpdateAudit(updated: PrototypeAudit) {
    setAudits(prev => prev.map(a => a.id === updated.id ? updated : a));
    setSelectedId(updated.id);
  }

  const selectedAudit = audits.find(a => a.id === selectedId);

  const navItems = [
    { key: 'dashboard',  label: 'Dashboard',    icon: <DashboardOutlinedIcon   sx={{ fontSize: 18 }} />, badge: null },
    { key: 'new-audit',  label: 'New audit',     icon: <AddCircleOutlineIcon    sx={{ fontSize: 18 }} />, badge: null },
    { key: 'review',     label: 'Review queue',  icon: <RateReviewOutlinedIcon  sx={{ fontSize: 18 }} />, badge: pendingCount > 0 ? pendingCount : null },
  ];

  function handleNavClick(key: string) {
    if (key === 'review') {
      // Filter to pending, show dashboard
      setView('dashboard');
    } else {
      setView(key as View);
    }
  }

  return (
    <ThemeProvider theme={quietCommandTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: qc.bg, display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <Box sx={{
          height: 48,
          bgcolor: qc.bg,
          borderBottom: `1px solid ${qc.surfaceBorder}`,
          display: 'flex',
          alignItems: 'center',
          px: 3,
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <img src="/airspace-logo.svg" alt="Airspace" style={{ height: 20 }} />
            <Box sx={{ width: '1px', height: 16, bgcolor: qc.surfaceBorder }} />
            <Typography sx={{ fontFamily: qc.fontMono, fontSize: 11, fontWeight: 700, letterSpacing: '0.10em', color: qc.green }}>
              DESIGN AUDIT
            </Typography>
          </Stack>
        </Box>

        {/* Body */}
        <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

          {/* Sidebar */}
          <Box sx={{
            width: 220,
            bgcolor: qc.bg,
            borderRight: `1px solid ${qc.surfaceBorder}`,
            flexShrink: 0,
            pt: 2,
          }}>
            <List dense disablePadding>
              {navItems.map(item => {
                const isActive = (item.key === 'dashboard' && view === 'dashboard') ||
                                 (item.key === 'new-audit' && view === 'new-audit');
                return (
                  <ListItemButton
                    key={item.key}
                    selected={isActive}
                    onClick={() => handleNavClick(item.key)}
                    sx={{
                      mx: 1,
                      borderRadius: '2px',
                      mb: 0.25,
                      '&.Mui-selected': { bgcolor: qc.greenTint },
                      '&.Mui-selected:hover': { bgcolor: qc.greenDim },
                      '&:hover': { bgcolor: qc.greenTint },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 32, color: isActive ? qc.green : qc.titanium }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontFamily: qc.fontBody,
                        fontSize: 14,
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? qc.textPrimary : qc.titanium,
                      }}
                    />
                    {item.badge !== null && (
                      <Box sx={{
                        minWidth: 18, height: 18, borderRadius: '2px',
                        bgcolor: qc.amberDim, color: qc.amber,
                        fontFamily: qc.fontMono, fontSize: 10, fontWeight: 700,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        px: 0.5,
                      }}>
                        {item.badge}
                      </Box>
                    )}
                  </ListItemButton>
                );
              })}
            </List>
          </Box>

          {/* Content */}
          <Box sx={{ flex: 1, overflow: 'auto', position: 'relative' }}>
            {/* Gradient mesh */}
            <Box sx={{ position: 'fixed', width: 500, height: 500, background: qc.green, opacity: 0.05, filter: 'blur(120px)', top: -100, right: 0, borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />
            <Box sx={{ position: 'relative', zIndex: 1, p: 4 }}>
              <Fade in key={view} timeout={150}>
                <Box>
                  {view === 'dashboard' && (
                    <AuditDashboard
                      audits={audits}
                      onSelectAudit={handleSelectAudit}
                      onNewAudit={handleNewAudit}
                    />
                  )}
                  {view === 'new-audit' && (
                    <AuditForm
                      onBack={() => setView('dashboard')}
                      onSubmit={handleSubmitAudit}
                    />
                  )}
                  {view === 'audit-detail' && selectedAudit && (
                    <AuditDetail
                      audit={selectedAudit}
                      onBack={() => setView('dashboard')}
                      onUpdateAudit={handleUpdateAudit}
                    />
                  )}
                </Box>
              </Fade>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
