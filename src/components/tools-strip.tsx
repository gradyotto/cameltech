import gmail from '@/assets/gmail.svg.asset.json';
import quickbooks from '@/assets/quickbooks.svg.asset.json';
import googleSheets from '@/assets/google-sheets.svg.asset.json';
import hubspot from '@/assets/hubspot.svg.asset.json';
import excel from '@/assets/microsoft-excel.svg.asset.json';
import slack from '@/assets/slack.svg.asset.json';

const tools = [
  { name: 'Gmail', logo: gmail },
  { name: 'QuickBooks', logo: quickbooks },
  { name: 'Google Sheets', logo: googleSheets },
  { name: 'HubSpot', logo: hubspot },
  { name: 'Microsoft Excel', logo: excel },
  { name: 'Slack', logo: slack },
];

export function ToolsStrip() {
  return <section id="tools" className="ct-wrap ct-tools" aria-labelledby="tools-heading">
    <div className="ct-section-intro"><small>Tools we work with</small><h2 id="tools-heading">Built around the tools you already use.</h2></div>
    <div className="ct-tool-list">{tools.map(({ name, logo }) => <div key={name}><img src={logo.url} alt={name} width="120" height="36" loading="lazy" /></div>)}</div>
  </section>;
}
