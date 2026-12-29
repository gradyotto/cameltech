import { createFileRoute } from '@tanstack/react-router';
import { SiteHeader } from '@/components/site-header';
import { ReviewForm } from '@/components/review-form';
import { BookingLink } from '@/components/booking-link';
import { isPath, type Interest } from '@/lib/services';

export const Route=createFileRoute('/review')({
 validateSearch:(raw:Record<string,unknown>):{interest?:Interest | undefined}=>({interest:isPath(raw['interest'])?raw['interest']:undefined}),
 staticData:{sitemap:true},
 head:()=>({meta:[{title:'Send a note | CamelTech'},{name:'description',content:'Prefer to write? Tell Grady about the manual work slowing your team down, or book a free 20-minute call.'},{property:'og:title',content:'Talk to Grady about your business | CamelTech'},{property:'og:description',content:'Send a note or book a free 20-minute call.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}],links:[{rel:'canonical',href:'https://cameltech.ai/review'}]}),
 component:Review,
});

function Review(){const search=Route.useSearch();const navigate=Route.useNavigate();const interest=search.interest??'unsure';return <div className="ct"><SiteHeader/><main><section className="ct-wrap ct-review"><small>Prefer to write?</small><h1>Send Grady a note.</h1><p>Tell us what’s slowing your team down. Grady will email you to follow up. You can also <BookingLink location="review">book a free 20-minute call</BookingLink>.</p><ReviewForm interest={interest} onInterest={next=>{void navigate({to:'.',search:{interest:next},resetScroll:false});}}/></section></main><footer className="ct-footer">CamelTech · Based in Phoenix · In person or online</footer></div>;}
