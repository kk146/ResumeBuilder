import React from 'react';
import TemplateOne from './TemplateOne';
import TemplateTwo from './TemplateTwo';
import TemplateThree from './TemplateThree';
import TemplateFour from './TemplateFour';

function TemplateRenderer({ templateId, data }) {
  switch (Number(templateId)) {
    case 1:
      return <TemplateOne data={data} />;
    case 2:
      return <TemplateTwo data={data} />;
    case 3:
      return <TemplateThree data={data} />;
    case 4:
      return <TemplateFour data={data} />;
    default:
      return <TemplateOne data={data} />;
  }
}

export default TemplateRenderer;
