'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckIcon from '@mui/icons-material/Check';
import { qc } from '@/components/shells/greenfield/quietCommandTheme';
import {
  PrototypeAudit, AuditSurface, ChecklistStatus, CHECKLIST_ITEMS,
} from '@/prototype/data/mockData';

interface Props {
  onBack: () => void;
  onSubmit: (audit: PrototypeAudit) => void;
}

const SURFACES: AuditSurface[] = ['ASAP', 'Ops Dashboard', 'Fleet Manager', 'Customer Mobile', 'Commander', 'Greenfield'];

const STEPS = ['Prototype info', 'Checklist', 'Review & submit'];

type ResultMap = Record<string, { status: ChecklistStatus; notes: string }>;

const categories = [...new Set(CHECKLIST_ITEMS.map(i => i.category))];

export default function AuditForm({ onBack, onSubmit }: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [surface, setSurface] = useState<AuditSurface | ''>('');
  const [url, setUrl] = useState('');
  const [hypothesis, setHypothesis] = useState('');
  const [results, setResults] = useState<ResultMap>(() =>
    Object.fromEntries(CHECKLIST_ITEMS.map(i => [i.id, { status: 'pending', notes: '' }]))
  );
  const [requestReview, setRequestReview] = useState(true);

  function setResult(id: string, status: ChecklistStatus) {
    setResults(prev => ({ ...prev, [id]: { ...prev[id], status } }));
  }
  function setNote(id: string, notes: string) {
    setResults(prev => ({ ...prev, [id]: { ...prev[id], notes } }));
  }

  const step1Valid = name.trim() && surface && url.trim() && hypothesis.trim();
  const pendingCount = Object.values(results).filter(r => r.status === 'pending').length;
  const failCount = Object.values(results).filter(r => r.status === 'fail').length;

  function handleSubmit() {
    const now = new Date();
    const audit: PrototypeAudit = {
      id: `AUD-${String(Math.floor(Math.random() * 900) + 100)}`,
      prototypeName: name.trim(),
      surface: surface as AuditSurface,
      submitter: 'You',
      submittedAt: now,
      status: requestReview ? 'pending-review' : 'self-reviewed',
      prototypeUrl: url.trim(),
      hypothesis: hypothesis.trim(),
      checklistResults: CHECKLIST_ITEMS.map(i => ({
        itemId: i.id,
        status: results[i.id]?.status ?? 'pending',
        notes: results[i.id]?.notes ?? '',
      })),
    };
    onSubmit(audit);
  }

  const statusColor: Record<ChecklistStatus, string> = {
    pass: qc.green, fail: qc.rose, na: qc.titanium, pending: qc.titanium,
  };

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mb: 2, color: qc.titanium, fontFamily: qc.fontMono, fontSize: 11 }}>
        ALL AUDITS
      </Button>
      <Typography variant="h6" sx={{ mb: 0.5 }}>NEW AUDIT</Typography>
      <Typography variant="h3" sx={{ mb: 3 }}>Self-review checklist</Typography>

      <Stepper
        activeStep={step}
        sx={{
          mb: 4,
          '& .MuiStepLabel-label': { fontFamily: qc.fontBody, fontSize: 13, color: qc.titanium },
          '& .MuiStepLabel-label.Mui-active': { color: qc.textPrimary, fontWeight: 600 },
          '& .MuiStepLabel-label.Mui-completed': { color: qc.green },
          '& .MuiStepIcon-root': { color: 'rgba(122,138,128,0.2)' },
          '& .MuiStepIcon-root.Mui-active': { color: qc.green },
          '& .MuiStepIcon-root.Mui-completed': { color: qc.green },
          '& .MuiStepConnector-line': { borderColor: qc.surfaceBorder },
        }}
      >
        {STEPS.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
      </Stepper>

      {/* Step 0: Prototype info */}
      {step === 0 && (
        <Paper sx={{ p: 3, maxWidth: 640 }}>
          <Typography variant="h4" sx={{ mb: 2.5 }}>About the prototype</Typography>
          <Stack spacing={2.5}>
            <TextField
              label="Prototype name"
              value={name}
              onChange={e => setName(e.target.value)}
              fullWidth
              placeholder="e.g. Driver Earnings Dashboard"
            />
            <TextField
              select
              label="Surface"
              value={surface}
              onChange={e => setSurface(e.target.value as AuditSurface)}
              fullWidth
            >
              {SURFACES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>
            <TextField
              label="Prototype URL"
              value={url}
              onChange={e => setUrl(e.target.value)}
              fullWidth
              placeholder="http://localhost:3000"
            />
            <TextField
              label="Hypothesis (one sentence)"
              value={hypothesis}
              onChange={e => setHypothesis(e.target.value)}
              fullWidth
              multiline
              rows={2}
              placeholder="What are you testing and for whom?"
            />
          </Stack>
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              disabled={!step1Valid}
              onClick={() => setStep(1)}
            >
              Continue
            </Button>
          </Box>
        </Paper>
      )}

      {/* Step 1: Checklist */}
      {step === 1 && (
        <Box>
          <Stack spacing={2} sx={{ mb: 3 }}>
            {categories.map(cat => {
              const items = CHECKLIST_ITEMS.filter(i => i.category === cat);
              return (
                <Paper key={cat}>
                  <Box sx={{ borderBottom: `1px solid ${qc.surfaceBorder}`, px: 2.5, py: 1.5 }}>
                    <Typography variant="h5" sx={{ color: qc.green }}>{cat.toUpperCase()}</Typography>
                  </Box>
                  <Box>
                    {items.map((item, idx) => {
                      const r = results[item.id];
                      return (
                        <Box key={item.id}>
                          {idx > 0 && <Divider />}
                          <Box sx={{ px: 2.5, py: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, mb: 1 }}>
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, fontWeight: 600, color: qc.textPrimary, mb: 0.25 }}>
                                  {item.rule}
                                </Typography>
                                <Typography variant="body2">{item.description}</Typography>
                              </Box>
                              <ToggleButtonGroup
                                size="small"
                                exclusive
                                value={r?.status === 'pending' ? null : r?.status}
                                onChange={(_, val) => { if (val) setResult(item.id, val as ChecklistStatus); }}
                                sx={{ flexShrink: 0 }}
                              >
                                {(['pass', 'fail', 'na'] as ChecklistStatus[]).map(s => (
                                  <ToggleButton
                                    key={s}
                                    value={s}
                                    sx={{
                                      fontFamily: qc.fontMono,
                                      fontSize: 10,
                                      fontWeight: 700,
                                      letterSpacing: '0.06em',
                                      px: 1.5,
                                      py: 0.5,
                                      color: qc.titanium,
                                      borderColor: qc.surfaceBorder,
                                      '&.Mui-selected': {
                                        bgcolor: s === 'pass' ? qc.greenDim : s === 'fail' ? qc.roseDim : 'rgba(122,138,128,0.12)',
                                        color: statusColor[s],
                                        borderColor: s === 'pass' ? qc.green : s === 'fail' ? qc.rose : qc.titanium,
                                      },
                                    }}
                                  >
                                    {s.toUpperCase()}
                                  </ToggleButton>
                                ))}
                              </ToggleButtonGroup>
                            </Box>
                            {r?.status === 'fail' && (
                              <TextField
                                size="small"
                                fullWidth
                                placeholder="Describe the issue…"
                                value={r.notes}
                                onChange={e => setNote(item.id, e.target.value)}
                                sx={{ mt: 1 }}
                              />
                            )}
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </Paper>
              );
            })}
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Button startIcon={<ArrowBackIcon />} onClick={() => setStep(0)} sx={{ color: qc.titanium }}>Back</Button>
            <Button variant="contained" endIcon={<ArrowForwardIcon />} onClick={() => setStep(2)}>
              Review submission
            </Button>
          </Stack>
        </Box>
      )}

      {/* Step 2: Summary */}
      {step === 2 && (
        <Box>
          <Paper sx={{ p: 3, maxWidth: 640, mb: 3 }}>
            <Typography variant="h4" sx={{ mb: 2 }}>Summary</Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2">Prototype</Typography>
                <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, color: qc.textPrimary }}>{name}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2">Surface</Typography>
                <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, color: qc.textPrimary }}>{surface}</Typography>
              </Box>
              <Divider />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2">Checks passed</Typography>
                <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, color: qc.green }}>
                  {Object.values(results).filter(r => r.status === 'pass').length} / {CHECKLIST_ITEMS.length}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2">Checks failed</Typography>
                <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, color: failCount > 0 ? qc.rose : qc.titanium }}>
                  {failCount}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2">Unanswered</Typography>
                <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, color: pendingCount > 0 ? qc.amber : qc.titanium }}>
                  {pendingCount}
                </Typography>
              </Box>
              <Divider />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={requestReview}
                    onChange={e => setRequestReview(e.target.checked)}
                    sx={{ color: qc.titanium, '&.Mui-checked': { color: qc.green } }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: qc.textPrimary }}>
                    Request designer review after submission
                  </Typography>
                }
              />
            </Stack>
          </Paper>
          <Stack direction="row" justifyContent="space-between" sx={{ maxWidth: 640 }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => setStep(1)} sx={{ color: qc.titanium }}>Back</Button>
            <Button variant="contained" startIcon={<CheckIcon />} onClick={handleSubmit}>
              Submit audit
            </Button>
          </Stack>
        </Box>
      )}
    </Box>
  );
}
