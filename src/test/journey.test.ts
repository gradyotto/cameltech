import {describe,it,expect} from 'vitest';
import {parseJourneySearch, pathKeys, scenarioKeys, services} from '@/lib/services';
import {reviewSchema} from '@/lib/contact-schema';
import {scenarios} from '@/lib/demo-scenarios';
import {safeAnalyticsProperties} from '@/lib/posthog';
describe('journey rules',()=>{
 it('has no selection on a generic visit and ignores invalid choices',()=>{expect(parseJourneySearch({})).toEqual({});expect(parseJourneySearch({path:'bad',scenario:'bad'})).toEqual({});});
 it('keeps a valid path and scenario for direct links',()=>{expect(parseJourneySearch({path:'daily',scenario:'invoices'})).toEqual({path:'daily',scenario:'invoices'});});
 it.each(pathKeys)('accepts a consultation for %s without invented business or meeting details',interest=>{expect(reviewSchema.parse({name:'Test',email:'test@example.com',interest,answer:'A practical task',website:'',requestId:'11111111-1111-4111-8111-111111111111'}).interest).toBe(interest);});
 it('rejects an empty context, invalid email, unknown interest and a filled spam trap',()=>{const input={name:'Test',email:'test@example.com',interest:'unsure',answer:'Help',website:'',requestId:'11111111-1111-4111-8111-111111111111'};for(const change of [{answer:''},{email:'bad'},{interest:'bad'},{website:'spam'}])expect(reviewSchema.safeParse({...input,...change}).success).toBe(false);});
 it('covers four scenarios with three distinct visible work products',()=>{for(const scenario of scenarioKeys){expect(new Set(pathKeys.map(path=>scenarios[scenario].paths[path].result)).size).toBe(3);}});
 it('keeps only allowlisted analytics categories, never typed answers or amounts',()=>{expect(safeAnalyticsProperties({path:'daily',scenario:'invoices',location:'hero',email:'person@example.com',answer:'Private',amount:3000})).toEqual({path:'daily',scenario:'invoices',location:'hero',pillar:'automate'});expect(safeAnalyticsProperties({path:'private text',location:'unknown'})).toEqual({});});
 it('names the three pillars and keeps the existing service addresses',()=>{expect(pathKeys.map(p=>services[p].title)).toEqual(['Explore.','Automate.','Build.']);expect(pathKeys.map(p=>services[p].route)).toEqual(['/ai-consulting','/workflow-automation','/custom-ai-development']);expect(safeAnalyticsProperties({path:'curious'})['pillar']).toBe('explore');expect(safeAnalyticsProperties({path:'all-in'})['pillar']).toBe('build');expect(safeAnalyticsProperties({path:'unsure'})['pillar']).toBeUndefined();});
});
