import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { SHOW_CLIENT_BRIEF, SHOW_FREELANCE_OFFER } from "@/content/visibility";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 lg:p-16 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-8">Privacy Policy (GDPR Compliant)</h1>
            <p className="text-muted-foreground mb-10">Last updated: 30 October 2026</p>
            
            <div className="prose prose-lg max-w-none text-[#333333] leading-[1.8] 
              prose-headings:text-secondary prose-headings:font-bold prose-headings:mt-10 prose-headings:mb-4 
              prose-h2:text-2xl prose-h3:text-xl
              prose-p:my-4 prose-p:text-[1.125rem]
              prose-a:text-primary hover:prose-a:text-primary/80
              prose-li:my-2 prose-ul:my-4">
              
              <p>Welcome to Mori Sobhani's website. I respect your privacy and am committed to protecting your personal data in compliance with the General Data Protection Regulation (GDPR) and the UK GDPR. This privacy policy will inform you as to how I look after your personal data when you visit my website and tell you about your privacy rights and how the law protects you.</p>

              <h2>1. Important Information and Who I Am</h2>
              <p><strong>Data Controller:</strong> Mori Sobhani is the data controller and is responsible for your personal data (collectively referred to as "I", "me", or "my" in this privacy policy).</p>
              <p>This privacy policy aims to give you information on how I collect and process your personal data through your use of this website, including any data you may provide through this website when you sign up to a newsletter, purchase a product or service, or take part in a competition.</p>
              <p>This website is not intended for children and I do not knowingly collect data relating to children.</p>

              <h2>2. The Data I Collect About You</h2>
              <p>Personal data, or personal information, means any information about an individual from which that person can be identified. It does not include data where the identity has been removed (anonymous data).</p>
              <p>I may collect, use, store and transfer different kinds of personal data about you which I have grouped together as follows:</p>
              <ul>
                <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data</strong> includes email address and telephone numbers.</li>
                <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
                <li><strong>Usage Data</strong> includes information about how you use my website, products and services.</li>
                <li><strong>Marketing and Communications Data</strong> includes your preferences in receiving marketing from me and your communication preferences.</li>
              </ul>

              <h2>3. How Is Your Personal Data Collected?</h2>
              <p>I use different methods to collect data from and about you including through:</p>
              <ul>
                <li><strong>Direct interactions.</strong> You may give me your Identity and Contact Data by filling in forms or by corresponding with me by post, phone, email or otherwise. {SHOW_FREELANCE_OFFER
                  ? "When you use the contact form or the client brief form on this website, the details you enter are sent to me by email through Web3Forms (web3forms.com), a third-party form service, and are used only to reply to your enquiry and prepare for our work together. The client brief form also keeps your answers in your own browser until you send them, so you can finish it later."
                  : SHOW_CLIENT_BRIEF
                    ? "When you use the contact form or the client brief form on this website, the details you enter are sent to me by email through Web3Forms (web3forms.com), a third-party form service, and are used only to reply to you. The client brief form also keeps your answers in your own browser until you send them, so you can finish it later."
                    : "When you use the contact form on this website, the details you enter are sent to me by email through Web3Forms (web3forms.com), a third-party form service, and are used only to reply to your message."}</li>
                <li><strong>Automated technologies or interactions.</strong> As you interact with my website, I will automatically collect Technical Data about your equipment, browsing actions and patterns. I collect this personal data by using cookies, server logs and other similar technologies. Please see my Cookie Policy for further details.</li>
              </ul>

              <h2>4. Legal Basis for Processing Your Data</h2>
              <p>Under the GDPR, I must have a valid legal basis to process your personal data. I rely on the following legal bases:</p>
              <ul>
                <li><strong>Consent:</strong> You have given clear consent for me to process your personal data for a specific purpose (e.g., subscribing to a newsletter).</li>
                <li><strong>Contract:</strong> The processing is necessary for a contract I have with you, or because you have asked me to take specific steps before entering into a contract.</li>
                <li><strong>Legitimate Interests:</strong> The processing is necessary for my legitimate interests or the legitimate interests of a third party, unless there is a good reason to protect your personal data which overrides those legitimate interests.</li>
                <li><strong>Legal Obligation:</strong> The processing is necessary for me to comply with the law.</li>
              </ul>

              <h2>5. Data Security</h2>
              <p>I have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, I limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know. They will only process your personal data on my instructions and they are subject to a duty of confidentiality.</p>

              <h2>6. Data Retention</h2>
              <p>I will only retain your personal data for as long as reasonably necessary to fulfil the purposes I collected it for, including for the purposes of satisfying any legal, regulatory, tax, accounting or reporting requirements. I may retain your personal data for a longer period in the event of a complaint or if I reasonably believe there is a prospect of litigation in respect to my relationship with you.</p>

              <h2>7. Your Legal Rights Under GDPR</h2>
              <p>Under the GDPR, you have the following rights in relation to your personal data:</p>
              <ul>
                <li><strong>The right to be informed:</strong> You have the right to be informed about the collection and use of your personal data.</li>
                <li><strong>The right of access:</strong> You have the right to request a copy of the personal data I hold about you.</li>
                <li><strong>The right to rectification:</strong> You have the right to request that I correct any inaccurate or incomplete personal data.</li>
                <li><strong>The right to erasure (Right to be forgotten):</strong> You have the right to request the deletion or removal of your personal data where there is no compelling reason for its continued processing.</li>
                <li><strong>The right to restrict processing:</strong> You have the right to block or suppress the processing of your personal data.</li>
                <li><strong>The right to data portability:</strong> You have the right to obtain and reuse your personal data for your own purposes across different services.</li>
                <li><strong>The right to object:</strong> You have the right to object to the processing of your personal data in certain circumstances (e.g., for direct marketing).</li>
                <li><strong>Rights in relation to automated decision making and profiling:</strong> You have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning you or similarly significantly affects you.</li>
              </ul>
              <p>If you wish to exercise any of the rights set out above, please contact me.</p>

              <h2>8. International Transfers</h2>
              <p>Whenever I transfer your personal data out of the UK or the EEA, I ensure a similar degree of protection is afforded to it by ensuring at least one of the following safeguards is implemented: I will only transfer your personal data to countries that have been deemed to provide an adequate level of protection for personal data; or where I use certain service providers, I may use specific contracts approved for use in the UK which give personal data the same protection it has in the UK.</p>

              <h2>9. Contact Details</h2>
              <p>If you have any questions about this privacy policy or my privacy practices, or if you wish to exercise your legal rights, please contact me at:</p>
              <p>Email: mori@mrsobhani.uk</p>
              <p>You have the right to make a complaint at any time to the Information Commissioner's Office (ICO), the UK supervisory authority for data protection issues (www.ico.org.uk). I would, however, appreciate the chance to deal with your concerns before you approach the ICO so please contact me in the first instance.</p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
