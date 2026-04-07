'use client';

import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AddIcon from '@mui/icons-material/Add';
import { qc } from '@/components/shells/greenfield/quietCommandTheme';
import { PrototypeAudit, AuditStatus, CHECKLIST_ITEMS } from '@/prototype/data/mockData';

interface Props {
  audits: PrototypeAudit[];
  onSelectAudit: (id: string) => void;
  onNewAudit: () => void;
}

const STATUS_CONFIG: Record<AuditStatus, { label: string; color: string; bg: string }> = {
  draft:            { label: 'DRAFT',          color: qc.titanium, bg: 'rgba(122,138,128,0.12)' },
  'self-reviewed':  { label: 'SELF-REVIEWED',  color: qc.cyan,     bg: qc.cyanDim },
  'pending-review': { label: 'PENDING REVIEW', color: qc.amber,    bg: qc.amberDim },
  approved:         { label: 'APPROVED',        color: qc.green,    bg: qc.greenDim },
  'needs-work':     { label: 'NEEDS WORK',      color: qc.rose,     bg: qc.roseDim },
};

function criticalPassRate(audit: PrototypeAudit): string {
  const criticals = CHECKLIST_ITEMS.filter(i => i.severity === 'critical');
  const passed = criticals.filter(i => audit.checklistResults.find(r => r.itemId === i.id)?.status === 'pass').length;
  return `${passed}/${criticals.length}`;
}

function formatDate(d: Date): string {
  const hours = Math.floor((Date.now() - d.getTime()) / 3600000);
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function AuditDashboard({ audits, onSelectAudit, onNewAudit }: Props) {
  const stats = useMemo(() => ({
    total: audits.length,
    pending: audits.filter(a => a.status === 'pending-review').length,
    approved: audits.filter(a => a.status === 'approved').length,
    needsWork: audits.filter(a => a.status === 'needs-work').length,
  }), [audits]);

  const statCards = [
    { label: 'TOTAL AUDITS',   value: stats.total,    icon: <AssignmentOutlinedIcon sx={{ fontSize: 18, color: qc.titanium }} />, color: qc.textPrimary },
    { label: 'PENDING REVIEW', value: stats.pending,  icon: <HourglassEmptyIcon    sx={{ fontSize: 18, color: qc.amber }}    />, color: qc.amber },
    { label: 'APPROVED',       value: stats.approved, icon: <CheckCircleOutlineIcon sx={{ fontSize: 18, color: qc.green }}   />, color: qc.green },
    { label: 'NEEDS WORK',     value: stats.needsWork,icon: <ErrorOutlineIcon       sx={{ fontSize: 18, color: qc.rose }}    />, color: qc.rose },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 3 }}>
        <Box>
          <Typography variant="h6" sx={{ mb: 0.5 }}>DESIGN AUDIT</Typography>
          <Typography variant="h3">Prototype Reviews</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={onNewAudit} sx={{ px: 3, mt: 0.5 }}>
          New audit
        </Button>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, mb: 3 }}>
        {statCards.map(card => (
          <Paper key={card.label} sx={{ p: 2.5 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
              {card.icon}
              <Typography variant="h5">{card.label}</Typography>
            </Stack>
            <Typography sx={{ fontFamily: qc.fontMono, fontSize: 32, fontWeight: 700, color: card.color, lineHeight: 1 }}>
              {card.value}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Paper>
        <Box sx={{ borderBottom: `1px solid ${qc.surfaceBorder}`, px: 2.5, py: 1.5 }}>
          <Typography variant="h5" sx={{ color: qc.green }}>ALL AUDITS</Typography>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Prototype</TableCell>
              <TableCell>Surface</TableCell>
              <TableCell>Submitter</TableCell>
              <TableCell>Critical checks</TableCell>
              <TableCell>Submitted</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {audits.map(audit => {
              const cfg = STATUS_CONFIG[audit.status];
              return (
                <TableRow
                  key={audit.id}
                  sx={{ cursor: 'pointer', '&:hover': { bgcolor: qc.greenTint } }}
                  onClick={() => onSelectAudit(audit.id)}
                >
                  <TableCell sx={{ color: qc.titanium }}>{audit.id}</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: qc.textPrimary }}>{audit.prototypeName}</TableCell>
                  <TableCell>{audit.surface}</TableCell>
                  <TableCell>{audit.submitter}</TableCell>
                  <TableCell>{criticalPassRate(audit)}</TableCell>
                  <TableCell sx={{ color: qc.titanium }}>{formatDate(audit.submittedAt)}</TableCell>
                  <TableCell>
                    <Chip label={cfg.label} sx={{ bgcolor: cfg.bg, color: cfg.color }} size="small" />
                  </TableCell>
                  <TableCell onClick={e => e.stopPropagation()}>
                    <Button
                      size="small"
                      endIcon={<OpenInNewIcon sx={{ fontSize: 12 }} />}
                      href={audit.prototypeUrl}
                      target="_blank"
                      sx={{ fontSize: 11, fontFamily: qc.fontMono, color: qc.titanium, minWidth: 0 }}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
