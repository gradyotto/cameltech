import {describe,it,expect,vi} from 'vitest';
const mocks=vi.hoisted(()=>({send:vi.fn(),update:vi.fn(),eq:vi.fn().mockResolvedValue({error:null})}));
vi.mock('@/lib/email-templates/send-email',()=>({sendTemplateEmail:mocks.send}));
vi.mock('@/integrations/supabase/client.server',()=>({supabaseAdmin:{from:()=>({update:mocks.update})}}));
import {sendReviewEmails} from '@/lib/contact-email.server';
describe('saved consultation email behavior',()=>{
 it('records a failed notification and sent confirmation without rejecting a saved inquiry',async()=>{
  mocks.update.mockReturnValue({eq:mocks.eq});mocks.send.mockRejectedValueOnce(new Error('Send failed')).mockResolvedValueOnce({sent:true});
  const log=vi.spyOn(console,'error').mockImplementation(()=>{});
  await expect(sendReviewEmails('saved-id',{name:'Test',businessName:'Test Company',employeeCount:10,industry:'home-services',email:'test@example.com',interest:'daily',answer:'Task',website:'',requestId:'11111111-1111-4111-8111-111111111111'})).resolves.toBeUndefined();
  expect(mocks.update).toHaveBeenCalledWith({notification_status:'failed',confirmation_status:'sent'});
  expect(mocks.send).toHaveBeenCalledWith('contact-notification','grady@cameltech.ai',expect.objectContaining({templateData:expect.objectContaining({interest:'Automate · Automation & Integration',message:'Task',businessName:'Test Company',businessType:'Home services',bookingUrl:'https://cal.com/'}),idempotencyKey:'contact-notification-saved-id'}));
  log.mockRestore();
 });
});
