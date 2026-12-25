import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/service-page';
import { services } from '@/lib/services';
const service=services['all-in'];
export const Route=createFileRoute('/custom-ai-development')({
 staticData:{sitemap:true},
 head:()=>({meta:[{title:`${service.label}: ${service.name} — CamelTech`},{name:'description',content:service.pitch},{property:'og:title',content:`${service.label}: ${service.name} — CamelTech`},{property:'og:description',content:service.pitch},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}],links:[{rel:'canonical',href:'https://cameltech.ai/custom-ai-development'}]}),
 component:Page,
});
function Page(){return <ServicePage path="all-in"/>;}
