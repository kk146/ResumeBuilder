import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Chip, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TemplateRenderer from './templates/TemplateRenderer';

function TemplateCard({ template, dummyData, onUseTemplate }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const updateScale = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / 595);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box className="template-card-wrapper" data-testid={`template-card-${template.id}`}>
      {/* Scaled Preview Area */}
      <Box className="template-preview-scaler" ref={containerRef}>
        <Box
          className="template-preview-inner"
          sx={{ transform: `scale(${scale})` }}
        >
          <TemplateRenderer templateId={template.id} data={dummyData} />
        </Box>

        {/* Hover Overlay */}
        <Box className="template-hover-overlay">
          <Button
            variant="contained"
            color="primary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => onUseTemplate(template.id)}
            sx={{
              boxShadow: '0 8px 20px rgba(25, 118, 210, 0.45)',
              px: 3,
            }}
          >
            Use Template
          </Button>
        </Box>
      </Box>

      {/* Footer Info */}
      <Box
        sx={{
          p: 2,
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          bgcolor: '#ffffff',
        }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            {template.name}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {template.description}
          </Typography>
        </Box>
        <Chip
          label={template.tag}
          size="small"
          sx={{
            bgcolor: `${template.accentColor}15`,
            color: template.accentColor,
            fontWeight: 600,
            flexShrink: 0,
          }}
        />
      </Box>
    </Box>
  );
}

export default TemplateCard;
