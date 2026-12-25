import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/service-page';
import { services } from '@/lib/services';
const service=services['daily'];
export const Route=createFileRoute('/workflow-automation')({
 staticData:{sitemap:true},
 head:()=>({meta:[{title:`${service.label}: ${service.name} — CamelTech`},{name:'description',content:service.pitch},{property:'og:title',content:`${service.label}: ${service.name} — CamelTech`},{property:'og:description',content:service.pitch},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}],links:[{rel:'canonical',href:'https://cameltech.ai/workflow-automation'}]}),
 component:Page,
});
function Page(){return <ServicePage path="daily"/>;}
