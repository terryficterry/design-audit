'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Collapse from '@mui/material/Collapse';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import BlockIcon from '@mui/icons-material/Block';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import { qc } from '@/components/shells/greenfield/quietCommandTheme';
import {
  PrototypeAudit, AuditStatus, ChecklistStatus, CommentSeverity,
  CHECKLIST_ITEMS, ReviewComment,
} from '@/prototype/data/mockData';

interface Props {
  audit: PrototypeAudit;
  onBack: () => void;
  onUpdateAudit: (updated: PrototypeAudit) => void;
}

const STATUS_CONFIG: Record<AuditStatus, { label: string; color: string; bg: string }> = {
  draft:            { label: 'DRAFT',          color: qc.titanium, bg: 'rgba(122,138,128,0.12)' },
  'self-reviewed':  { label: 'SELF-REVIEWED',  color: qc.cyan,     bg: qc.cyanDim },
  'pending-review': { label: 'PENDING REVIEW', color: qc.amber,    bg: qc.amberDim },
  approved:         { label: 'APPROVED',        color: qc.green,    bg: qc.greenDim },
  'needs-work':     { label: 'NEEDS WORK',      color: qc.rose,     bg: qc.roseDim },
};

const ITEM_STATUS_ICON: Record<ChecklistStatus, React.ReactNode> = {
  pass:    <CheckCircleOutlineIcon sx={{ fontSize: 16, color: qc.green }} />,
  fail:    <CancelOutlinedIcon    sx={{ fontSize: 16, color: qc.rose }}  />,
  na:      <RemoveCircleOutlineIcon sx={{ fontSize: 16, color: qc.titanium }} />,
  pending: <RemoveCircleOutlineIcon sx={{ fontSize: 16, color: qc.titanium, opacity: 0.4 }} />,
};

const COMMENT_CONFIG: Record<CommentSeverity, { icon: React.ReactNode; color: string; bg: string }> = {
  blocking:   { icon: <BlockIcon sx={{ fontSize: 14, color: qc.rose }} />,           color: qc.rose,    bg: qc.roseDim },
  suggestion: { icon: <LightbulbOutlinedIcon sx={{ fontSize: 14, color: qc.amber }}/>, color: qc.amber,  bg: qc.amberDim },
  praise:     { icon: <StarOutlineIcon sx={{ fontSize: 14, color: qc.green }} />,    color: qc.green,   bg: qc.greenDim },
};

function groupByCategory(itemIds: string[]) {
  const grouped: Record<string, typeof CHECKLIST_ITEMS> = {};
  CHECKLIST_ITEMS.filter(i => itemIds.includes(i.id)).forEach(item => {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  });
  return grouped;
}

export default function AuditDetail({ audit, onBack, onUpdateAudit }: Props) {
  const [tab, setTab] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  const categories = groupByCategory(CHECKLIST_ITEMS.map(i => i.id));
  const statusCfg = STATUS_CONFIG[audit.status];

  const fails = audit.checklistResults.filter(r => r.status === 'fail');
  const passes = audit.checklistResults.filter(r => r.status === 'pass');

  function handleApprove() {
    const comment: ReviewComment = reviewComment.trim()
      ? { id: `c-${Date.now()}`, itemId: null, comment: reviewComment.trim(), severity: 'praise' }
      : null as unknown as ReviewComment;

    onUpdateAudit({
      ...audit,
      status: 'approved',
      designerReview: {
        reviewer: 'You',
        reviewedAt: new Date(),
        decision: 'approved',
        comments: [
          ...(audit.designerReview?.comments ?? []),
          ...(comment ? [comment] : []),
        ],
      },
    });
    setShowReviewForm(false);
    setReviewComment('');
  }

  function handleRequestChanges() {
    if (!reviewComment.trim()) return;
    const comment: ReviewComment = {
      id: `c-${Date.now()}`,
      itemId: null,
      comment: reviewComment.trim(),
      severity: 'blocking',
    };
    onUpdateAudit({
      ...audit,
      status: 'needs-work',
      designerReview: {
        reviewer: 'You',
        reviewedAt: new Date(),
        decision: 'needs-work',
        comments: [
          ...(audit.designerReview?.comments ?? []),
          comment,
        ],
      },
    });
    setShowReviewForm(false);
    setReviewComment('');
  }

  return (
    <Box>
      {/* Back + header */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={onBack}
        sx={{ mb: 2, color: qc.titanium, fontFamily: qc.fontMono, fontSize: 11 }}
      >
        ALL AUDITS
      </Button>

      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 3 }}>
        <Box>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
            <Typography variant="h6">{audit.id}</Typography>
            <Chip label={statusCfg.label} sx={{ bgcolor: statusCfg.bg, color: statusCfg.color }} size="small" />
          </Stack>
          <Typography variant="h3" sx={{ mb: 0.5 }}>{audit.prototypeName}</Typography>
          <Typography variant="body2">
            {audit.surface} · {audit.submitter}
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5} sx={{ mt: 0.5 }}>
          <Button
            variant="outlined"
            endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
            href={audit.prototypeUrl}
            target="_blank"
            sx={{ fontFamily: qc.fontMono, fontSize: 11 }}
          >
            Open prototype
          </Button>
          {(audit.status === 'pending-review' || audit.status === 'self-reviewed') && (
            <Button variant="contained" onClick={() => setShowReviewForm(v => !v)}>
              Leave review
            </Button>
          )}
        </Stack>
      </Box>

      {/* Hypothesis */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" sx={{ mb: 1 }}>HYPOTHESIS</Typography>
        <Typography variant="body2" sx={{ color: qc.textPrimary }}>{audit.hypothesis}</Typography>
      </Paper>

      {/* Review form (collapsible) */}
      <Collapse in={showReviewForm}>
        <Paper sx={{ p: 2.5, mb: 3, border: `1px solid ${qc.surfaceBorderStrong}` }}>
          <Typography variant="h4" sx={{ mb: 2 }}>Designer review</Typography>
          <TextField
            multiline
            rows={3}
            fullWidth
            placeholder="Add overall feedback or notes for the submitter…"
            value={reviewComment}
            onChange={e => setReviewComment(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Stack direction="row" spacing={1.5}>
            <Button
              variant="contained"
              startIcon={<ThumbUpOutlinedIcon />}
              onClick={handleApprove}
              sx={{ bgcolor: qc.green, color: qc.bg, '&:hover': { bgcolor: '#3AA85E' } }}
            >
              Approve
            </Button>
            <Button
              variant="outlined"
              startIcon={<ThumbDownOutlinedIcon />}
              onClick={handleRequestChanges}
              disabled={!reviewComment.trim()}
              sx={{ borderColor: qc.rose, color: qc.rose, '&:hover': { borderColor: qc.rose, bgcolor: qc.roseDim } }}
            >
              Request changes
            </Button>
            <Button variant="text" onClick={() => setShowReviewForm(false)}>Cancel</Button>
          </Stack>
        </Paper>
      </Collapse>

      {/* Summary chips */}
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 15, color: qc.green }} />
          <Typography sx={{ fontFamily: qc.fontMono, fontSize: 12, color: qc.green }}>{passes.length} passed</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <CancelOutlinedIcon sx={{ fontSize: 15, color: qc.rose }} />
          <Typography sx={{ fontFamily: qc.fontMono, fontSize: 12, color: qc.rose }}>{fails.length} failed</Typography>
        </Box>
      </Stack>

      {/* Tabs */}
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{
          mb: 2,
          borderBottom: `1px solid ${qc.surfaceBorder}`,
          '& .MuiTab-root': { fontFamily: qc.fontBody, fontWeight: 600, fontSize: 14, textTransform: 'none', color: qc.titanium },
          '& .Mui-selected': { color: qc.green },
          '& .MuiTabs-indicator': { bgcolor: qc.green },
        }}
      >
        <Tab label="Checklist results" />
        <Tab label={`Designer review${audit.designerReview ? ' ✓' : ''}`} />
      </Tabs>

      {/* Tab 0: Checklist */}
      {tab === 0 && (
        <Stack spacing={2}>
          {Object.entries(categories).map(([category, items]) => (
            <Paper key={category}>
              <Box sx={{ borderBottom: `1px solid ${qc.surfaceBorder}`, px: 2.5, py: 1.5 }}>
                <Typography variant="h5" sx={{ color: qc.green }}>{category.toUpperCase()}</Typography>
              </Box>
              <Box>
                {items.map((item, idx) => {
                  const result = audit.checklistResults.find(r => r.itemId === item.id);
                  const status = result?.status ?? 'pending';
                  return (
                    <Box key={item.id}>
                      {idx > 0 && <Divider />}
                      <Box sx={{ px: 2.5, py: 1.75, display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                        <Box sx={{ mt: 0.25, flexShrink: 0 }}>{ITEM_STATUS_ICON[status]}</Box>
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.25 }}>
                            <Typography sx={{ fontFamily: qc.fontMono, fontSize: 13, fontWeight: 600, color: qc.textPrimary }}>
                              {item.rule}
                            </Typography>
                            <Chip
                              label={item.severity}
                              size="small"
                              sx={{
                                bgcolor: item.severity === 'critical' ? qc.roseDim : item.severity === 'major' ? qc.amberDim : 'rgba(122,138,128,0.12)',
                                color: item.severity === 'critical' ? qc.rose : item.severity === 'major' ? qc.amber : qc.titanium,
                                fontSize: 9,
                              }}
                            />
                          </Stack>
                          <Typography variant="body2" sx={{ mb: result?.notes ? 0.75 : 0 }}>{item.description}</Typography>
                          {result?.notes && (
                            <Box sx={{ bgcolor: status === 'fail' ? qc.roseDim : qc.greenDim, borderRadius: '2px', px: 1.5, py: 0.75, mt: 0.5 }}>
                              <Typography sx={{ fontFamily: qc.fontMono, fontSize: 12, color: status === 'fail' ? qc.rose : qc.green }}>
                                {result.notes}
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Paper>
          ))}
        </Stack>
      )}

      {/* Tab 1: Designer review */}
      {tab === 1 && (
        <Box>
          {!audit.designerReview ? (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2">No designer review yet.</Typography>
              {(audit.status === 'pending-review' || audit.status === 'self-reviewed') && (
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => { setTab(0); setShowReviewForm(true); }}>
                  Start review
                </Button>
              )}
            </Paper>
          ) : (
            <Stack spacing={2}>
              <Paper sx={{ p: 2.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h5" sx={{ mb: 0.5 }}>REVIEWED BY</Typography>
                    <Typography sx={{ fontFamily: qc.fontMono, fontSize: 14, color: qc.textPrimary }}>{audit.designerReview.reviewer}</Typography>
                  </Box>
                  <Chip
                    label={audit.designerReview.decision === 'approved' ? 'APPROVED' : 'NEEDS WORK'}
                    sx={{
                      bgcolor: audit.designerReview.decision === 'approved' ? qc.greenDim : qc.roseDim,
                      color: audit.designerReview.decision === 'approved' ? qc.green : qc.rose,
                    }}
                  />
                </Stack>
              </Paper>
              {audit.designerReview.comments.map(comment => {
                const cfg = COMMENT_CONFIG[comment.severity];
                const linkedItem = comment.itemId ? CHECKLIST_ITEMS.find(i => i.id === comment.itemId) : null;
                return (
                  <Paper key={comment.id} sx={{ p: 2.5, border: `1px solid ${cfg.color}22` }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: linkedItem ? 0.5 : 1 }}>
                      {cfg.icon}
                      <Typography variant="overline" sx={{ color: cfg.color }}>{comment.severity}</Typography>
                    </Stack>
                    {linkedItem && (
                      <Typography sx={{ fontFamily: qc.fontMono, fontSize: 11, color: qc.titanium, mb: 0.75 }}>
                        Re: {linkedItem.rule}
                      </Typography>
                    )}
                    <Typography variant="body2" sx={{ color: qc.textPrimary }}>{comment.comment}</Typography>
                  </Paper>
                );
              })}
            </Stack>
          )}
        </Box>
      )}
    </Box>
  );
}
