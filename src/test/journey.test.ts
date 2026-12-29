import {describe,it,expect} from 'vitest';
import {operationsReview, parseJourneySearch, pathKeys, scenarioKeys, services} from '@/lib/services';
import {reviewSchema} from '@/lib/contact-schema';
import {scenarios} from '@/lib/demo-scenarios';
import {safeAnalyticsProperties} from '@/lib/posthog';

const reviewInput={name:'Test',businessName:'Test Company',employeeCount:10,industry:'home-services',email:'test@example.com',answer:'A practical task',website:'',requestId:'11111111-1111-4111-8111-111111111111'} as const;

describe('journey rules',()=>{
 it('has no selection on a generic visit and ignores invalid choices',()=>{expect(parseJourneySearch({})).toEqual({});expect(parseJourneySearch({path:'bad',scenario:'bad'})).toEqual({});});
 it('keeps a valid path and scenario for legacy direct links',()=>{expect(parseJourneySearch({path:'daily',scenario:'invoices'})).toEqual({path:'daily',scenario:'invoices'});});
 it.each(pathKeys)('accepts a consultation for %s with company details',interest=>{expect(reviewSchema.parse({...reviewInput,interest}).interest).toBe(interest);});
 it('rejects missing company details, invalid email, unknown interest and a filled spam trap',()=>{for(const change of [{answer:''},{businessName:''},{industry:'bad'},{email:'bad'},{interest:'bad'},{website:'spam'}])expect(reviewSchema.safeParse({...reviewInput,interest:'unsure',...change}).success).toBe(false);});
 it('allows company size to be omitted',()=>{const {employeeCount:_,...input}=reviewInput;expect(reviewSchema.parse({...input,interest:'unsure'}).employeeCount).toBeUndefined();});
 it('uses one shared Operations Review for every service',()=>{expect(operationsReview.name).toBe('Operations Review');expect(operationsReview.duration).toBe('2–3 weeks');expect(pathKeys.every(path=>services[path].boundary.length>0)).toBe(true);});
 it('covers four legacy scenarios with three distinct visible work products',()=>{for(const scenario of scenarioKeys){expect(new Set(pathKeys.map(path=>scenarios[scenario].paths[path].result)).size).toBe(3);}});
 it('keeps only allowlisted analytics categories, never typed answers or amounts',()=>{expect(safeAnalyticsProperties({path:'daily',scenario:'invoices',location:'hero',email:'person@example.com',answer:'Private',amount:3000})).toEqual({path:'daily',scenario:'invoices',location:'hero',pillar:'automate'});expect(safeAnalyticsProperties({path:'private text',location:'unknown'})).toEqual({});});
 it('names the three pillars and keeps the existing service addresses',()=>{expect(pathKeys.map(p=>services[p].title)).toEqual(['Explore.','Automate.','Build.']);expect(pathKeys.map(p=>services[p].route)).toEqual(['/ai-consulting','/workflow-automation','/custom-ai-development']);expect(safeAnalyticsProperties({path:'curious'})['pillar']).toBe('explore');expect(safeAnalyticsProperties({path:'all-in'})['pillar']).toBe('build');expect(safeAnalyticsProperties({path:'unsure'})['pillar']).toBeUndefined();});
});
