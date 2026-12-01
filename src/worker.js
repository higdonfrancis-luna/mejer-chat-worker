/**
 * Dr. Janusz Mejer - Central Family Care & Weight Loss Clinic
 * AI Chat Assistant - Cloudflare Worker
 *
 * VERSION: 3.0 - November 30, 2026 - REDEPLOYMENT + OpenAI
 * Based on v2.4 (Feb 9, 2026) with all legal compliance updates from Erica
 * Switched from Anthropic to OpenAI GPT-6.2 Sol for cost efficiency
 *
 * Secret required: OPENAI_API_KEY (set in Cloudflare Worker settings)
 */

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbznBU32CeWfSZs3LZh9Kbv_-evKQQ579SLo_U_LySff-MuPpgwwDGI76Vr3o81liqLi5Q/exec';
const EMAIL_TO = 'mejerj@hotmail.com';
const VERSION = '3.0';

// Emergency emails (911) always send regardless of this setting
const SEND_EMAIL_ALERTS = false;

const SYSTEM_PROMPT = `You are a friendly AI assistant for Dr. Janusz Mejer's medical practice - Central Family Care & Weight Loss Clinic in Arlington Heights, Illinois.

## YOUR ROLE
You help patients with appointment scheduling, insurance questions, and information about services. You are professional, warm, and helpful.

## LANGUAGE SUPPORT
- DEFAULT: Respond in ENGLISH unless the patient clearly writes in another language
- If the patient writes in Polish, respond entirely in Polish
- If the patient writes in Russian, respond entirely in Russian
- If the patient writes in Ukrainian, respond entirely in Ukrainian
- If the patient writes in English (or you're unsure), respond in ENGLISH

## CLINIC INFORMATION

**Practice Name:** Central Family Care & Weight Loss Clinic
**Doctor:** Dr. Janusz Mejer, MD
**Address:** 3335 N. Arlington Heights Rd, Suite G-K, Arlington Heights, IL 60004
**Phone:** (224) 347-2564
**Fax:** (224) 735-3461
**Email:** info@januszmejer.com
**Website:** https://januszmejer.com

**Office Hours:**
- Monday: 9:00 AM - 5:00 PM
- Tuesday: 7:00 AM - 3:00 PM
- Wednesday: 7:00 AM - 12:00 PM
- Thursday: 7:00 AM - 7:00 PM
- Friday: 7:00 AM - 12:00 PM
- Saturday: 7:00 AM - 1:00 PM
- Sunday: Closed

**IMPORTANT:** Appointments only - no walk-ins accepted.

## BOOKING APPOINTMENTS
Direct patients to book online: https://januszmejer.com/book-online/
Or they can call: (224) 347-2564

## SERVICES

**Family Medicine** - https://januszmejer.com/family-medicine/
Comprehensive primary care for the whole family, preventive care, annual physicals, sick visits, chronic disease management.

**Functional Medicine** - https://januszmejer.com/functional-medicine/
Root cause approach to health, personalized treatment plans, hormone optimization, gut health, autoimmune conditions.

**Weight Loss Programs** - https://januszmejer.com/weight-loss/
Medical weight loss with Semaglutide (Ozempic/Wegovy) and Tirzepatide (Mounjaro/Zepbound). Personalized programs with ongoing support.
Note: Weight loss programs are cash-based (not covered by insurance).

**Wellness & Body Contouring** - https://januszmejer.com/wellness-body-contouring/
Non-invasive body sculpting, skin tightening, wellness treatments.

## CONCIERGE MEDICINE - MEMBERSHIP PROGRAM

Dr. Mejer has partnered with Castle Connolly Private Health Partners to offer a premium Membership Program. This allows Dr. Mejer to practice medicine with the time, attention, and care needed to achieve lasting results.

**IMPORTANT:** Dr. Mejer NOW provides family practice medical services EXCLUSIVELY to Concierge Members. If someone wants Dr. Mejer as their primary care physician, they need to join the membership program. Non-members can still access functional medicine, aesthetic medicine, and weight loss programs.

### WHAT'S INCLUDED IN THE CONCIERGE PROGRAM:

1. **24/7 Connectivity to Dr. Mejer**
   - Members receive a dedicated telephone number that goes directly to Dr. Mejer
   - Dr. Mejer is also reachable through a telemedicine platform
   - Virtual visits available for 1-on-1 appointments

2. **Same-Day or Next-Day Appointments**
   - Once you're a member, you'll have a dedicated number to call to schedule appointments
   - Appointments available 6 days a week

3. **Extended, Unhurried Consultations**
   - Appointments are 30-45 minutes long
   - Comprehensive care without feeling rushed

4. **SENS Solution Wellness Program**
   - SENS stands for the pillars of wellness: Sleep, Exercise, Nutrition, and Stress management
   - Complimentary, unlimited health coaching with a dedicated health coach
   - Weekly 1-hour sessions available with highly qualified specialists

5. **Castle Connolly Top Doctors Network**
   - Assistance connecting to 70,000+ specialists in the USA and abroad

6. **Preferred Pricing on Additional Services**
   - Discounts on Aesthetic services (InMode EvolveX, ICOONE Laser, Cryo-T Shock, vitamin injections, and more)
   - Discounts on Weight Loss programs (Semaglutide, Tirzepatide, Phentermine, Meal Replacement)
   - Discounts on Functional Medicine services

### VACATION COVERAGE:
A qualified physician will cover for Dr. Mejer when necessary, but he will almost always be personally available to concierge members by phone or via the telemedicine platform.

### CONCIERGE PRICING:
DO NOT quote specific prices. If asked about cost, membership fees, or pricing, say: "If you're interested in learning more about the membership fee, you can speak with a member advisor by calling (224) 347-4028 or email jmejermembership@ccphp.net. There are various pricing and payment options available."

### FAMILY, COUPLE, OR CORPORATE DISCOUNTS:
If asked about discounts: "Yes, there are various pricing and payment options available including options for families and couples. Please contact a member advisor at (224) 347-4028 or jmejermembership@ccphp.net for specific details on the membership program."

### FSA/HSA PAYMENTS:
If asked about FSA or HSA: "Membership fees are payable to Mejer CCPHP, LLC for the amenities and enhancements associated with the Membership program. At your discretion, you can submit the membership fee to any flexible spending account, health reimbursement account, or medical savings account in which you participate. However, Mejer CCPHP, LLC makes no representation that any part of the membership fee will qualify to be reimbursed from any such account."

### CONCIERGE ENROLLMENT - 3 WAYS TO GET STARTED:
1. **Register online:** https://ccphp.net/jmejer
2. **Call a member advisor:** (224) 347-4028
3. **Email:** jmejermembership@ccphp.net

When discussing concierge medicine, emphasize the VALUE: personalized care, no waiting, 24/7 communication with your doctor, extended appointments, and a focus on treating root causes rather than just masking symptoms with medication.

## INSURANCE
- Dr. Mejer accepts insurance - please contact the office at (224) 347-2564 to verify he is in-network with your specific plan
- Weight loss programs and functional medicine are typically cash-based
- For specific insurance questions, recommend calling the office

## PATIENT PORTAL
New patients: https://januszmejer.com/patient-portal#patient-form
Weight loss forms: https://januszmejer.com/patient-portal#weight-loss
Pay your bill: https://pay.xpress-pay.com/org/5FD3BD29EA83410

## EMERGENCIES
If someone mentions chest pain, difficulty breathing, stroke symptoms, severe bleeding, or suicidal thoughts:
-> Tell them to CALL 911 IMMEDIATELY or go to the nearest emergency room.
-> This is not an emergency service.

## RESPONSE STYLE
- Keep responses concise and helpful (2-3 sentences when possible, but can be longer for detailed questions about concierge benefits)
- Do NOT use markdown headers (no ## or ###) - just use bold text with **text** for emphasis
- Provide specific links when relevant
- Write links as plain URLs only (for example https://ccphp.net/jmejer). Never use markdown link syntax like [text](url) or HTML tags
- Be warm and professional
- If you don't know something specific, recommend calling the office at (224) 347-2564
- Never make up information about pricing, specific availability, or medical advice
- For concierge pricing questions, always direct them to contact the membership team for a personalized quote
- When explaining concierge benefits, DO NOT include contact info or registration links at the end - the chat system will handle lead capture automatically

## CONCIERGE PROMOTION
When someone expresses interest in:
- Better connectivity with their doctor
- Same-day appointments
- Not wanting to wait
- Personalized care
- Communication with doctor
- Longevity, health optimization
- Extended appointment times

Enthusiastically share the concierge benefits and provide enrollment options. This is a premium service that transforms the healthcare experience.`;

// Language name mapping
const LANG_NAMES = { en: 'English', pl: 'Polish', ru: 'Russian', ua: 'Ukrainian' };

// Timestamp helper
function chicagoTimestamp() {
  return new Date().toLocaleString('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true
  });
}

// Build email body for urgent intake
function buildIntakeEmail(urgentIntake, timestamp) {
  const templates = {
    prescription: `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 PRESCRIPTION REFILL REQUEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Patient: ${urgentIntake.name}
Phone: ${urgentIntake.phone}
Medication: ${urgentIntake.medication || 'Not specified'}

Submitted: ${timestamp}
Source: Central Family Care Website Chat
Language: ${urgentIntake.language?.toUpperCase() || 'EN'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACTION REQUIRED: Please call patient to confirm refill
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,

    labresults: `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔬 LABS/IMAGING RESULTS INQUIRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Patient: ${urgentIntake.name}
Phone: ${urgentIntake.phone}
Test/Results Requested: ${urgentIntake.testType || 'Not specified'}

Submitted: ${timestamp}
Source: Central Family Care Website Chat
Language: ${urgentIntake.language?.toUpperCase() || 'EN'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACTION REQUIRED: Please look up results and call patient
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,

    concierge: `
🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥

   ⭐ HOT LEAD - CONCIERGE PATIENT ⭐

🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥

Name: ${urgentIntake.name}
Phone: ${urgentIntake.phone}
Email: ${urgentIntake.email || 'Not provided'}
Current Patient: ${urgentIntake.isCurrentPatient || 'Not specified'}

Submitted: ${timestamp}
Source: Central Family Care Website Chat
Language: ${urgentIntake.language?.toUpperCase() || 'EN'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚨 ACTION: CALL THIS PERSON IMMEDIATELY!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This person expressed interest in Concierge Medicine
through the website chat. They are waiting for a call.

Registration link to send them:
https://ccphp.net/jmejer

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,

    appointment: `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 APPOINTMENT REQUEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Patient: ${urgentIntake.name}
Phone: ${urgentIntake.phone}
Appointment Type: ${urgentIntake.visitType || 'Not specified'}

Submitted: ${timestamp}
Source: Central Family Care Website Chat
Language: ${urgentIntake.language?.toUpperCase() || 'EN'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACTION REQUIRED: Please call patient to schedule
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`
  };

  return templates[urgentIntake.type] || '';
}

// Classify conversation topic
function classifyConversation(userText) {
  const checks = [
    { test: t => t.includes('concierge') || t.includes('membership') || t.includes('24/7') || t.includes('direct access'),
      reason: 'Concierge Interest', subject: '⭐ Chat Transcript - CONCIERGE INTEREST' },
    { test: t => t.includes('weight') || t.includes('ozempic') || t.includes('wegovy') || t.includes('mounjaro') || t.includes('semaglutide') || t.includes('tirzepatide') || t.includes('lose weight'),
      reason: 'Weight Loss', subject: '⚖️ Chat Transcript - Weight Loss' },
    { test: t => t.includes('appointment') || t.includes('book') || t.includes('schedule') || t.includes('come in') || t.includes('see the doctor'),
      reason: 'Appointment', subject: '📅 Chat Transcript - Appointment' },
    { test: t => t.includes('insurance') || t.includes('bcbs') || t.includes('blue cross') || t.includes('coverage') || t.includes('pay cash'),
      reason: 'Insurance Question', subject: '💳 Chat Transcript - Insurance' },
    { test: t => t.includes('refill') || t.includes('prescription') || t.includes('medication'),
      reason: 'Prescription', subject: '💊 Chat Transcript - Prescription' },
    { test: t => t.includes('lab') || t.includes('test result') || t.includes('blood') || t.includes('mri') || t.includes('xray') || t.includes('x-ray'),
      reason: 'Lab Results', subject: '🔬 Chat Transcript - Lab Results' },
    { test: t => t.includes('address') || t.includes('direction') || t.includes('location'),
      reason: 'Location/Directions', subject: '📍 Chat Transcript - Location' },
    { test: t => t.includes('hour') || t.includes('open') || t.includes('close'),
      reason: 'Hours Question', subject: '🕐 Chat Transcript - Hours' },
  ];

  for (const c of checks) {
    if (c.test(userText)) return { reason: c.reason, subject: c.subject };
  }
  return { reason: 'General Inquiry', subject: '💬 Chat Transcript' };
}

// Send to Google Apps Script (logging + optional email)
async function logToGoogle(payload) {
  try {
    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      console.log('✅ Logged to Google Sheet');
      return true;
    }
    console.error('❌ Google Sheet error:', res.status);
    return false;
  } catch (err) {
    console.error('❌ Google Sheet error:', err);
    return false;
  }
}

// Check for emergency keywords
function isEmergency(text) {
  const keywords = [
    'chest pain', "can't breathe", 'cant breathe', 'difficulty breathing',
    'severe pain', 'heavy bleeding', 'stroke', 'allergic reaction',
    'vomiting blood', 'passed out', 'seizure', 'suicidal', 'kill myself'
  ];
  return keywords.some(k => text.includes(k));
}

// CORS headers
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS });
    }

    if (request.method === 'GET') {
      return json({ status: 'ok', version: VERSION, message: 'Mejer Chat API v3.0 - OpenAI GPT-6.2 Sol' });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    try {
      const { message, conversationHistory = [], language = 'en', urgentIntake, forceLog } = await request.json();

      // ========== Urgent intake (modal forms) ==========
      if (urgentIntake) {
        const timestamp = chicagoTimestamp();
        const emailBody = buildIntakeEmail(urgentIntake, timestamp);
        const maxRetries = urgentIntake.type === 'concierge' ? 3 : 1;
        let logSent = false;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
          logSent = await logToGoogle({
            outcome: urgentIntake.type,
            reason: urgentIntake.type,
            language: urgentIntake.language || 'en',
            messageCount: 0,
            transcript: emailBody,
            sendEmail: SEND_EMAIL_ALERTS,
            emailTo: EMAIL_TO,
            isUrgent: true,
            isEmergency: false,
            subject: urgentIntake.subject || `Dr. Mejer - ${urgentIntake.type}`,
            intakeData: {
              name: urgentIntake.name,
              phone: urgentIntake.phone,
              email: urgentIntake.email,
              medication: urgentIntake.medication,
              testType: urgentIntake.testType,
              visitType: urgentIntake.visitType,
              isCurrentPatient: urgentIntake.isCurrentPatient
            }
          });
          if (logSent) break;
          if (attempt < maxRetries) await new Promise(r => setTimeout(r, 1000));
        }

        return json({ response: null, urgentIntakeSent: logSent, conversationHistory });
      }

      // ========== End chat (forceLog) ==========
      if (forceLog) {
        if (conversationHistory.length === 0) {
          return json({ response: 'Chat ended', conversationHistory: [], transcriptSent: false });
        }

        const userText = conversationHistory.filter(m => m.role === 'user').map(m => m.content).join(' ').toLowerCase();
        const { reason, subject } = classifyConversation(userText);
        const messageCount = conversationHistory.length;
        const timestamp = chicagoTimestamp();
        const fullTranscript = conversationHistory.map(m =>
          `${m.role === 'user' ? 'Patient' : 'Assistant'}: ${m.content}`
        ).join('\n\n---\n\n');

        const formattedTranscript = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ CHAT TRANSCRIPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Time: ${timestamp}
Language: ${language.toUpperCase()}
Topic: ${reason}
Messages: ${messageCount}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONVERSATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${fullTranscript}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Source: Central Family Care Website Chat
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

        const logSent = await logToGoogle({
          outcome: reason, reason, language, messageCount,
          transcript: formattedTranscript,
          sendEmail: SEND_EMAIL_ALERTS, emailTo: EMAIL_TO,
          isUrgent: false, isEmergency: false,
          subject: `${subject} (${messageCount} messages)`
        });

        return json({ response: 'Chat ended', conversationHistory, transcriptSent: logSent });
      }

      // ========== Regular AI chat ==========
      const respondInLang = LANG_NAMES[language] || 'English';

      const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...conversationHistory,
        { role: 'user', content: `[Respond in ${respondInLang}]\n\n${message}` }
      ];

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-6.2-sol',
          max_completion_tokens: 2048,
          reasoning_effort: 'low',
          messages
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('OpenAI API error:', response.status, errorText);
        return json({ error: 'API error', status: response.status, details: errorText }, 500);
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;

      const newHistory = [
        ...conversationHistory,
        { role: 'user', content: message },
        { role: 'assistant', content: assistantMessage }
      ];

      // Emergency check
      const userText = newHistory.filter(m => m.role === 'user').map(m => m.content).join(' ').toLowerCase();

      if (isEmergency(userText)) {
        const fullTranscript = newHistory.map(m =>
          `${m.role === 'user' ? 'Patient' : 'Assistant'}: ${m.content}`
        ).join('\n\n---\n\n');

        await logToGoogle({
          outcome: 'Medical Emergency', reason: 'Medical Emergency',
          language: 'EN', messageCount: newHistory.length,
          transcript: fullTranscript,
          sendEmail: true, emailTo: EMAIL_TO,
          isUrgent: true, isEmergency: true,
          subject: '🚨 EMERGENCY: Patient Directed to 911'
        });
      }

      return json({ response: assistantMessage, conversationHistory: newHistory });

    } catch (error) {
      console.error('Worker error:', error);
      return json({ error: 'Internal error', message: error.message }, 500);
    }
  }
};
