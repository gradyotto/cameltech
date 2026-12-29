import {describe,it,expect,vi,beforeEach} from 'vitest';
const m=vi.hoisted(()=>({lookup:vi.fn(),count:vi.fn(),insert:vi.fn(),send:vi.fn()}));
vi.mock('@tanstack/react-start',()=>({createServerFn:()=>({inputValidator:(validate:(d:unknown)=>unknown)=>({handler:(handler:({data}:{data:unknown})=>unknown)=>async(data:unknown)=>handler({data:validate(data)})})})}));
vi.mock('@/integrations/supabase/client.server',()=>({supabaseAdmin:{from:()=>({select:(_:string,options?:unknown)=>options?{eq:()=>({gte:m.count})}:{eq:()=>({maybeSingle:m.lookup})},insert:(data:unknown)=>{m.insert(data);return {select:()=>({single:async()=>({data:{id:'saved-id'},error:null})})};}})}}));
vi.mock('@/lib/contact-email.server',()=>({sendReviewEmails:m.send}));
import {submitReview} from '@/lib/contact.functions';
const input={name:'Test',businessName:'Test Company',employeeCount:10,industry:'home-services',email:'Test@example.com',interest:'daily',answer:'Task',website:'',requestId:'11111111-1111-4111-8111-111111111111'};
const call=submitReview as unknown as (data:unknown)=>Promise<{success:boolean;duplicate:boolean}>;
beforeEach(()=>{vi.clearAllMocks();m.lookup.mockResolvedValue({data:null,error:null});m.count.mockResolvedValue({count:0,error:null});});
describe('consultation save rules',()=>{
 it('saves once before sending emails with the submitted business details',async()=>{m.send.mockImplementation(async()=>{expect(m.insert).toHaveBeenCalledTimes(1);});expect(await call(input)).toEqual({success:true,duplicate:false});expect(m.insert).toHaveBeenCalledWith(expect.objectContaining({interest:'daily',email:'test@example.com',message:'Task',request_id:input.requestId}));expect(m.insert).toHaveBeenCalledWith(expect.objectContaining({business_name:'Test Company',business_type:'home-services',employee_count:10}));});
 it('does not insert or send again for a retried request id',async()=>{m.lookup.mockResolvedValue({data:{id:'existing'},error:null});expect(await call(input)).toEqual({success:true,duplicate:true});expect(m.insert).not.toHaveBeenCalled();expect(m.send).not.toHaveBeenCalled();});
 it('keeps the existing five requests per email per hour limit',async()=>{m.count.mockResolvedValue({count:5,error:null});await expect(call(input)).rejects.toThrow('several requests');expect(m.insert).not.toHaveBeenCalled();});
 it('rejects invalid email and filled honeypot before querying',async()=>{await expect(call({...input,email:'bad'})).rejects.toThrow();await expect(call({...input,website:'spam'})).rejects.toThrow();expect(m.lookup).not.toHaveBeenCalled();});
});
