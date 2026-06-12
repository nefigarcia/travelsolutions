import type { Client, Trip, Inquiry, FollowUp, EmailTemplate, Vendor, Destination, DashboardStats } from "./types";

export const mockClients: Client[] = [
  {
    id: "c1",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "(305) 555-0142",
    preferredContact: "email",
    birthday: "1985-04-15",
    anniversary: "2010-06-20",
    passportStatus: "valid",
    travelStyle: ["romantic", "luxury", "all_inclusive"],
    favoriteDestinations: ["Cancun", "Punta Cana", "Jamaica"],
    budgetRange: "$3,000–$6,000",
    tags: ["Luxury client", "Repeat client", "Honeymoon"],
    notes: "Prefers adults-only resorts. Celebrating 15th anniversary. Loves spa and fine dining.",
    createdAt: "2023-08-12",
    lastContact: "2024-06-01",
  },
  {
    id: "c2",
    name: "Michael Rodriguez",
    email: "m.rodriguez@email.com",
    phone: "(786) 555-0381",
    preferredContact: "phone",
    birthday: "1978-11-03",
    anniversary: "2005-09-14",
    passportStatus: "valid",
    travelStyle: ["cruise", "family"],
    favoriteDestinations: ["Alaska", "Caribbean", "Mediterranean"],
    budgetRange: "$6,000–$12,000",
    tags: ["Cruise lover", "Family traveler", "High-value client"],
    notes: "Travels with extended family. Prefers balcony cabins. Wife has dietary restrictions (gluten-free).",
    createdAt: "2023-03-05",
    lastContact: "2024-05-28",
  },
  {
    id: "c3",
    name: "Amanda Lee",
    email: "amanda.lee@email.com",
    phone: "(954) 555-0267",
    preferredContact: "text",
    birthday: "1992-07-22",
    passportStatus: "valid",
    travelStyle: ["destination_wedding", "luxury", "romantic"],
    favoriteDestinations: ["Punta Cana", "Riviera Maya", "St. Lucia"],
    budgetRange: "$15,000–$30,000",
    tags: ["Destination wedding", "Group leader", "High-value client"],
    notes: "Planning destination wedding for 45 guests. Very detail-oriented. Budget is flexible for the right venue.",
    createdAt: "2024-01-15",
    lastContact: "2024-06-03",
  },
  {
    id: "c4",
    name: "David Thompson",
    email: "d.thompson@email.com",
    phone: "(407) 555-0198",
    preferredContact: "email",
    birthday: "1970-02-28",
    passportStatus: "valid",
    travelStyle: ["cruise", "adventure", "cultural"],
    favoriteDestinations: ["Alaska", "Norway", "Iceland"],
    budgetRange: "$8,000–$15,000",
    tags: ["Cruise lover", "Adventure traveler", "Repeat client"],
    notes: "Retired teacher. Loves nature and wildlife. Prefers expedition-style cruises. Flexible on dates.",
    createdAt: "2022-11-20",
    lastContact: "2024-05-15",
  },
  {
    id: "c5",
    name: "Emily Carter",
    email: "emily.carter@email.com",
    phone: "(321) 555-0445",
    preferredContact: "email",
    birthday: "1988-09-10",
    passportStatus: "valid",
    travelStyle: ["family", "all_inclusive"],
    favoriteDestinations: ["Orlando", "Cancun", "Bahamas"],
    budgetRange: "$4,000–$8,000",
    tags: ["Family traveler", "Needs follow-up"],
    notes: "Mom of 3 (ages 5, 8, 12). Loves Disney and all-inclusive resorts. Flexible May-August.",
    createdAt: "2024-02-28",
    lastContact: "2024-05-30",
  },
];

export const mockTrips: Trip[] = [
  {
    id: "t1",
    title: "Johnson Family Cancun Vacation",
    clientId: "c1",
    clientName: "Sarah Johnson",
    destination: "Cancun, Mexico",
    departureDate: "2024-08-10",
    returnDate: "2024-08-17",
    travelers: 2,
    status: "booked",
    budget: 5500,
    bookingAmount: 5200,
    commissionRate: 0.1,
    vendor: "Sandals Resorts",
    confirmationNumber: "SND-284710",
    paymentDeadline: "2024-07-10",
    finalPaymentDate: "2024-07-10",
    notes: "Anniversary trip. Upgraded to oceanfront suite. Travel insurance purchased.",
    upsells: [
      { id: "u1", type: "Travel Insurance", description: "Allianz Gold plan", estimatedValue: 280, status: "accepted" },
      { id: "u2", type: "Couples Massage", description: "Spa package at resort", estimatedValue: 180, status: "offered" },
      { id: "u3", type: "Romantic Dinner", description: "Private beach dinner", estimatedValue: 220, status: "accepted" },
    ],
    createdAt: "2024-04-15",
    tripType: "all_inclusive",
  },
  {
    id: "t2",
    title: "Rodriguez Anniversary Cruise",
    clientId: "c2",
    clientName: "Michael Rodriguez",
    destination: "Alaska Cruise",
    departureDate: "2024-09-05",
    returnDate: "2024-09-12",
    travelers: 6,
    status: "final_payment_due",
    budget: 11000,
    bookingAmount: 10400,
    commissionRate: 0.1,
    vendor: "Norwegian Cruise Line",
    confirmationNumber: "NCL-938821",
    paymentDeadline: "2024-08-05",
    finalPaymentDate: "2024-08-05",
    notes: "Balcony cabin for couple, interior for rest of family. Gluten-free dining noted.",
    upsells: [
      { id: "u4", type: "Drink Package", description: "Ultimate Beverage Package", estimatedValue: 480, status: "accepted" },
      { id: "u5", type: "Excursion", description: "Glacier helicopter tour", estimatedValue: 350, status: "offered" },
      { id: "u6", type: "Travel Insurance", description: "Allianz AllTrips plan", estimatedValue: 520, status: "suggested" },
    ],
    createdAt: "2024-03-20",
    tripType: "cruise",
  },
  {
    id: "t3",
    title: "Lee Destination Wedding",
    clientId: "c3",
    clientName: "Amanda Lee",
    destination: "Punta Cana, Dominican Republic",
    departureDate: "2024-11-08",
    returnDate: "2024-11-15",
    travelers: 45,
    status: "planning",
    budget: 28000,
    bookingAmount: 0,
    commissionRate: 0.1,
    vendor: "Beaches Resorts",
    notes: "Group block of 22 rooms. Wedding ceremony on beach. Welcome dinner night 1.",
    upsells: [
      { id: "u7", type: "Room Upgrade", description: "Suite upgrades for wedding party", estimatedValue: 1200, status: "suggested" },
      { id: "u8", type: "Celebration Package", description: "Floral/decoration add-ons", estimatedValue: 800, status: "suggested" },
      { id: "u9", type: "Group Excursion", description: "Catamaran day for group", estimatedValue: 2200, status: "suggested" },
    ],
    createdAt: "2024-01-20",
    tripType: "destination_wedding",
  },
  {
    id: "t4",
    title: "Thompson Alaska Cruise",
    clientId: "c4",
    clientName: "David Thompson",
    destination: "Alaska Inside Passage",
    departureDate: "2024-07-20",
    returnDate: "2024-07-27",
    travelers: 2,
    status: "traveling_soon",
    budget: 9500,
    bookingAmount: 8800,
    commissionRate: 0.1,
    vendor: "Holland America Line",
    confirmationNumber: "HAL-774520",
    finalPaymentDate: "2024-06-20",
    notes: "Veranda stateroom. Pre-booked whale watching and Glacier Bay tour.",
    upsells: [
      { id: "u10", type: "Excursion", description: "Denali flightseeing tour", estimatedValue: 380, status: "accepted" },
      { id: "u11", type: "Wi-Fi Package", description: "Explorer internet plan", estimatedValue: 120, status: "declined" },
    ],
    createdAt: "2024-02-10",
    tripType: "cruise",
  },
  {
    id: "t5",
    title: "Carter Disney Family Trip",
    clientId: "c5",
    clientName: "Emily Carter",
    destination: "Walt Disney World, Orlando",
    departureDate: "2024-12-20",
    returnDate: "2024-12-27",
    travelers: 5,
    status: "awaiting_deposit",
    budget: 7500,
    bookingAmount: 6800,
    commissionRate: 0.08,
    vendor: "Disney Destinations",
    notes: "Magic Kingdom, EPCOT, Hollywood Studios. Character breakfast reserved.",
    upsells: [
      { id: "u12", type: "Park Hopper", description: "Park Hopper add-on", estimatedValue: 325, status: "suggested" },
      { id: "u13", type: "Dining Plan", description: "Disney Dining Plan", estimatedValue: 600, status: "offered" },
      { id: "u14", type: "Travel Insurance", description: "Travel Guard plan", estimatedValue: 220, status: "suggested" },
    ],
    createdAt: "2024-05-01",
    tripType: "disney",
  },
];

export const mockInquiries: Inquiry[] = [
  {
    id: "i1",
    type: "group",
    clientName: "Patricia Williams",
    email: "p.williams@email.com",
    phone: "(305) 555-0771",
    destination: "Caribbean",
    travelDates: "March 2025",
    travelers: 14,
    budget: "$1,200–$1,800 per person",
    travelStyle: "cruise",
    tripType: "cruise",
    status: "new",
    notes: "Family reunion cruise for extended family. Multigenerational group. Ages 8–72.",
    groupName: "Williams Family Reunion",
    cruiseLine: "Royal Caribbean",
    aiSummary: "Large multigenerational family group seeking Caribbean cruise. Mix of cabin types needed. High commission potential.",
    createdAt: "2024-06-04",
  },
  {
    id: "i2",
    type: "general",
    clientName: "James & Priya Patel",
    email: "james.patel@email.com",
    phone: "(561) 555-0234",
    destination: "Greece",
    travelDates: "September 2024",
    travelers: 2,
    budget: "$8,000–$12,000",
    travelStyle: "honeymoon",
    tripType: "honeymoon",
    status: "contacted",
    notes: "Honeymoon. First time to Europe. Want Santorini and possibly Athens.",
    aiSummary: "Honeymoon couple with generous budget. Greece is excellent fit. Santorini cave suite potential. High upsell opportunity.",
    createdAt: "2024-06-02",
  },
  {
    id: "i3",
    type: "general",
    clientName: "The Martinez Family",
    email: "carlos.martinez@email.com",
    phone: "(786) 555-0902",
    destination: "Mexico",
    travelDates: "July 2024",
    travelers: 5,
    budget: "$4,000–$6,000",
    travelStyle: "family",
    tripType: "all_inclusive",
    status: "quote_prepared",
    notes: "Family of 5 (3 kids aged 6, 9, 14). Want all-inclusive. Riviera Maya preferred.",
    aiSummary: "Family vacation with school-age children. Mexico all-inclusive is ideal. Family pool/kids club important.",
    createdAt: "2024-05-28",
  },
  {
    id: "i4",
    type: "group",
    clientName: "Rev. Thomas Green",
    email: "t.green@gracechurch.org",
    phone: "(407) 555-0556",
    destination: "Punta Cana",
    travelDates: "February 2025",
    travelers: 22,
    budget: "$1,500–$2,500 per person",
    travelStyle: "group",
    tripType: "group_trip",
    status: "follow_up_needed",
    notes: "Church group annual trip. Mix of singles, couples, and families. Resort with group activities.",
    groupName: "Grace Community Church Group",
    aiSummary: "Church group with mixed demographics. Punta Cana all-inclusive ideal. Group meeting space needed. Strong group commission.",
    createdAt: "2024-05-20",
  },
  {
    id: "i5",
    type: "general",
    clientName: "Laura & Steven Nguyen",
    email: "laura.nguyen@email.com",
    phone: "(954) 555-0348",
    destination: "Hawaii",
    travelDates: "October 2024",
    travelers: 20,
    budget: "$3,500–$5,000 per person",
    travelStyle: "luxury",
    tripType: "corporate",
    status: "waiting_client",
    notes: "Corporate incentive trip for top sales performers. 20 attendees. Luxury property required.",
    aiSummary: "Corporate incentive group. High budget per person. Luxury Hawaii property essential. Potential for recurring annual business.",
    createdAt: "2024-05-15",
  },
];

export const mockFollowUps: FollowUp[] = [
  {
    id: "f1",
    tripId: "t1",
    clientId: "c1",
    clientName: "Sarah Johnson",
    type: "Travel Insurance Reminder",
    triggerTiming: "7 days after booking",
    scheduledDate: "2024-04-22",
    status: "sent",
    message: "Hi Sarah! Just a quick reminder — I'd love to help you protect your Cancun trip with travel insurance. Plans start at about $240 for two travelers and cover trip cancellation, medical emergencies, and more.",
    requiresApproval: false,
  },
  {
    id: "f2",
    tripId: "t1",
    clientId: "c1",
    clientName: "Sarah Johnson",
    type: "Final Payment Reminder",
    triggerTiming: "30 days before departure",
    scheduledDate: "2024-07-10",
    status: "pending",
    message: "Hi Sarah, just a reminder that your final payment of $5,200 for your Cancun getaway is due on July 10th. Please let me know if you have any questions or need to make payment arrangements!",
    requiresApproval: true,
  },
  {
    id: "f3",
    tripId: "t2",
    clientId: "c2",
    clientName: "Michael Rodriguez",
    type: "Final Payment Due",
    triggerTiming: "30 days before departure",
    scheduledDate: "2024-08-05",
    status: "pending",
    message: "Hi Michael! Just a heads up — your final payment of $10,400 for the Alaska cruise is due on August 5th. Norwegian Cruise Line will automatically process your card on file unless we hear otherwise.",
    requiresApproval: true,
  },
  {
    id: "f4",
    tripId: "t4",
    clientId: "c4",
    clientName: "David Thompson",
    type: "Pre-Trip Packing Tips",
    triggerTiming: "7 days before departure",
    scheduledDate: "2024-07-13",
    status: "pending",
    message: "Hi David! Your Alaska adventure is almost here — just one week to go! I put together a quick packing checklist for Alaska cruises: layers are essential, waterproof jacket and shoes are a must, and bring binoculars for wildlife viewing!",
    requiresApproval: false,
  },
  {
    id: "f5",
    tripId: "t4",
    clientId: "c4",
    clientName: "David Thompson",
    type: "Welcome Home + Review Request",
    triggerTiming: "3 days after return",
    scheduledDate: "2024-07-30",
    status: "pending",
    message: "Welcome home, David! I hope Alaska was absolutely incredible. I'd love to hear all about it! When you have a moment, a quick Google review would mean the world to our small business.",
    requiresApproval: false,
  },
  {
    id: "f6",
    tripId: "t5",
    clientId: "c5",
    clientName: "Emily Carter",
    type: "Deposit Reminder",
    triggerTiming: "Immediately after inquiry",
    scheduledDate: "2024-06-05",
    status: "pending",
    message: "Hi Emily! So excited to help plan your Disney magic! To hold your rooms and package pricing, I recommend placing a deposit soon. Disney prices do increase regularly. Would you like me to place a hold today?",
    requiresApproval: true,
  },
];

export const mockTemplates: EmailTemplate[] = [
  {
    id: "tm1",
    title: "New Lead Welcome Reply",
    category: "New lead reply",
    subject: "Welcome! I'm excited to plan your trip to {{destination}}",
    body: `Hi {{client_name}},

Thank you so much for reaching out! I'm {{advisor_name}}, your personal travel advisor, and I'm thrilled to help you plan your upcoming trip to {{destination}}.

I've reviewed your inquiry and I have some wonderful options to share with you. Before I put together a formal quote, I'd love to ask a few quick questions to make sure I find the perfect match for you:

1. Are your travel dates flexible, or do you have specific dates in mind?
2. Are there any special occasions you're celebrating on this trip?
3. Do you have a preferred airline, or are you open to suggestions?

I'll be in touch within 24 hours with tailored recommendations. In the meantime, feel free to call or text me directly at any time.

Looking forward to creating something unforgettable for you!

Warmly,
{{advisor_name}}
Creative Travel Solutions`,
    variables: ["{{client_name}}", "{{destination}}", "{{advisor_name}}"],
  },
  {
    id: "tm2",
    title: "Cruise Inquiry Response",
    category: "Cruise inquiry reply",
    subject: "Your {{destination}} Cruise Options — Let's Find Your Perfect Sailing",
    body: `Hi {{client_name}},

Thank you for your interest in a cruise to {{destination}}! You've come to the right place — I specialize in cruise vacations and I can't wait to help you find the perfect sailing.

Based on your inquiry, here's what I'm thinking:

**Recommended Sailing Windows:** {{travel_dates}}
**Starting Price Range:** Based on your budget, we have excellent options in the {{budget}} range
**Top Cruise Lines to Consider:** Royal Caribbean, Norwegian, Carnival, and MSC all offer fantastic itineraries

To put together the most accurate quote, it would help to know:
- What cabin type do you prefer (interior, ocean view, balcony, or suite)?
- Are there specific ports you'd love to visit?
- Will you need flights included?

I'll have personalized options in your inbox within 24 hours. Cruises are booking fast for {{travel_dates}}, so let's move quickly!

Smooth sailing ahead,
{{advisor_name}}`,
    variables: ["{{client_name}}", "{{destination}}", "{{travel_dates}}", "{{budget}}", "{{advisor_name}}"],
  },
  {
    id: "tm3",
    title: "Group Travel Response",
    category: "Group travel reply",
    subject: "Group Trip to {{destination}} — Let's Make It Unforgettable",
    body: `Hi {{client_name}},

Wow — a group trip to {{destination}} sounds like such an amazing idea! Group travel is one of my specialties, and I love helping create seamless, memorable experiences for everyone involved.

Here's how I typically approach group bookings:

1. **Complimentary Group Amenities** — Most resorts and cruise lines offer free perks for groups (welcome receptions, room upgrades, onboard credits)
2. **Payment Flexibility** — Each traveler can pay individually so no one person is on the hook
3. **Dedicated Group Contact** — You'll have a single point of contact for every question

For a group of {{travelers}} travelers, I'll reach out to my preferred partners and get you multiple options to compare.

Can we set up a quick 15-minute call this week to go over the details? It's the fastest way to get you accurate pricing.

Excited to make this happen!
{{advisor_name}}`,
    variables: ["{{client_name}}", "{{destination}}", "{{travelers}}", "{{advisor_name}}"],
  },
  {
    id: "tm4",
    title: "Travel Insurance Upsell",
    category: "Insurance recommendation",
    subject: "Protect Your {{destination}} Trip — Travel Insurance Options",
    body: `Hi {{client_name}},

As we finalize the details for your {{destination}} trip, I wanted to make sure we talk about travel protection. I know it can feel like an added expense, but it's one of the most important things I recommend for every client.

Here's why it matters:
✅ Trip cancellation/interruption coverage
✅ Emergency medical coverage (especially important internationally)
✅ Lost luggage protection
✅ 24/7 emergency travel assistance

For your trip, I recommend the **Allianz Travel Protection Plan**, which starts at approximately \${{insurance_estimate}} for your group. That's peace of mind for every day of your trip.

Would you like me to include this in your final booking? I can add it with one click.

Your trip is an investment — let's protect it!
{{advisor_name}}`,
    variables: ["{{client_name}}", "{{destination}}", "{{insurance_estimate}}", "{{advisor_name}}"],
  },
  {
    id: "tm5",
    title: "Final Payment Reminder",
    category: "Final payment reminder",
    subject: "Reminder: Final Payment Due {{payment_due_date}} for Your {{destination}} Trip",
    body: `Hi {{client_name}},

Just a friendly reminder that your final payment of {{booking_amount}} for your upcoming trip to {{destination}} is due on **{{payment_due_date}}**.

To avoid any disruption to your booking, please make sure payment is processed by that date. If you have any questions about payment methods or need to make other arrangements, please reach out right away.

Your trip is coming up fast and I'm so excited for you! If there's anything else I can help with before you go — travel documents, packing tips, local recommendations — just ask.

{{advisor_name}}
Creative Travel Solutions
📞 Call or text anytime`,
    variables: ["{{client_name}}", "{{destination}}", "{{payment_due_date}}", "{{booking_amount}}", "{{advisor_name}}"],
  },
  {
    id: "tm6",
    title: "Welcome Home + Review Request",
    category: "Review/referral request",
    subject: "Welcome Home from {{destination}}! 🌴 How Was Your Trip?",
    body: `Hi {{client_name}},

Welcome home! I hope your trip to {{destination}} was absolutely incredible and that you're already dreaming about the next adventure.

I'd love to hear all about it — what was your favorite moment?

And if I made your trip a little easier and more magical, I would be SO grateful if you could take 60 seconds to leave me a review. It helps more travelers find me and means the world to our small business.

👉 [Leave a Google Review Here]

As a thank you, I'll send you a special discount on your next booking when you do!

Also — do you have any friends or family who would love the same experience? Referrals are the highest compliment, and I take great care of every client you send my way.

Until the next adventure,
{{advisor_name}}
Creative Travel Solutions`,
    variables: ["{{client_name}}", "{{destination}}", "{{advisor_name}}"],
  },
  {
    id: "tm7",
    title: "Deposit Reminder",
    category: "Deposit reminder",
    subject: "Don't Lose Your {{destination}} Spot — Deposit Due {{booking_deadline}}",
    body: `Hi {{client_name}},

Great news — I found the perfect option for your {{trip_type}} to {{destination}}! Availability is limited and prices are at their best right now.

To secure your booking, a deposit of [deposit amount] is required by **{{booking_deadline}}**.

Here's what happens when you deposit today:
✅ Your price is locked in
✅ Your preferred dates and cabin/room type are reserved
✅ You get access to early booking perks and amenities

Ready to make it official? Reply to this email or give me a call and I can have everything processed in minutes.

Don't let this one slip away — these dates are going fast!

{{advisor_name}}`,
    variables: ["{{client_name}}", "{{destination}}", "{{trip_type}}", "{{booking_deadline}}", "{{advisor_name}}"],
  },
  {
    id: "tm8",
    title: "Excursion Upsell",
    category: "Excursion upsell",
    subject: "Make Your {{destination}} Trip Even Better — Recommended Excursions",
    body: `Hi {{client_name}},

Your trip to {{destination}} is officially booked — how exciting! Now let's talk about making it truly unforgettable.

I've put together a few excursion recommendations that I think you'll absolutely love:

🐠 [Activity 1] — Perfect for your travel style
🏝️ [Activity 2] — A local favorite you won't want to miss
🌅 [Activity 3] — The most memorable experience in the area

Booking excursions in advance ensures availability (especially during peak season) and often comes with better pricing than booking on-site.

Would you like me to add any of these to your package? I can also suggest alternatives based on your preferences.

Adventure awaits!
{{advisor_name}}`,
    variables: ["{{client_name}}", "{{destination}}", "{{advisor_name}}"],
  },
];

export const mockVendors: Vendor[] = [
  {
    id: "v1",
    name: "Royal Caribbean International",
    type: "Cruise line",
    website: "www.royalcaribbean.com",
    contact: "1-800-327-6700 | agents@rccl.com",
    commissionNotes: "10-16% commission. Bonus commissions available on select sailings. CruisingPower agent portal.",
    bestFor: "Families, first-time cruisers, entertainment-focused travel",
    notes: "Best group pricing with 10+ cabins. Preferred group amenities include OBC and cocktail party.",
  },
  {
    id: "v2",
    name: "Carnival Cruise Line",
    type: "Cruise line",
    website: "www.carnival.com",
    contact: "1-800-819-3902 | travel.agents@carnival.com",
    commissionNotes: "10-15% commission. VIFP loyalty program benefits for clients.",
    bestFor: "Budget-friendly cruises, families, short cruises",
    notes: "Great for first-time cruisers and budget-conscious clients. Easy online booking system.",
  },
  {
    id: "v3",
    name: "Norwegian Cruise Line",
    type: "Cruise line",
    website: "www.ncl.com",
    contact: "1-866-234-7350 | travelagents@ncl.com",
    commissionNotes: "10-16% + BDM support. Free At Sea promos frequently available.",
    bestFor: "Freestyle dining, adventure itineraries, Alaska & Europe",
    notes: "Free at Sea promo is very strong selling point — often includes drink package, dining credits, and wifi.",
  },
  {
    id: "v4",
    name: "Sandals Resorts",
    type: "Resort brand",
    website: "www.sandals.com",
    contact: "1-888-726-3257 | sandals@luxuryinclusive.com",
    commissionNotes: "10% base commission. Up to 15% on select properties. WeddingMoons commission available.",
    bestFor: "Couples, honeymooners, luxury all-inclusive Caribbean",
    notes: "Adults-only. Exceptional quality. Strong honeymoon and anniversary market.",
  },
  {
    id: "v5",
    name: "Beaches Resorts",
    type: "Resort brand",
    website: "www.beaches.com",
    contact: "1-888-232-2437",
    commissionNotes: "10% commission. Group block commissions available.",
    bestFor: "Families, destination weddings, group travel",
    notes: "Family-friendly all-inclusive. Sesame Street characters, water parks, kids clubs.",
  },
  {
    id: "v6",
    name: "Delta Vacations",
    type: "Tour operator",
    website: "www.deltavacations.com",
    contact: "1-800-654-6559 | agentdesk@deltavacations.com",
    commissionNotes: "10% on packages. Additional overrides based on volume.",
    bestFor: "Air + hotel packages, flexible itineraries, domestic and international",
    notes: "Strong for clients who want packaged convenience. Easy to book via agent portal.",
  },
  {
    id: "v7",
    name: "Allianz Travel Insurance",
    type: "Travel insurance",
    website: "www.allianztravelinsurance.com",
    contact: "1-800-284-8300 | agent portal: agentmax.com",
    commissionNotes: "25-35% commission on all policies sold. One of highest commission rates in industry.",
    bestFor: "All clients — standard, comprehensive, and annual plans available",
    notes: "Always offer to every client. Very easy to add to booking. High commission relative to product cost.",
  },
  {
    id: "v8",
    name: "Viator",
    type: "Excursion provider",
    website: "www.viator.com",
    contact: "Partner portal: viatorforpartners.com",
    commissionNotes: "8% commission on bookings made through partner link.",
    bestFor: "Destination excursions, tours, transfers, unique experiences worldwide",
    notes: "Great resource for excursion recommendations. Huge inventory globally.",
  },
  {
    id: "v9",
    name: "Disney Destinations",
    type: "Tour operator",
    website: "www.disneytravelagents.com",
    contact: "1-800-325-2396",
    commissionNotes: "10% on packages. No commission on tickets only.",
    bestFor: "Families with children, Disney fans, multi-generational travel",
    notes: "Must be EarMarked to earn full commission. Disney College of Knowledge certification recommended.",
  },
];

export const mockDestinations: Destination[] = [
  {
    id: "d1",
    name: "Cancun, Mexico",
    region: "Mexico & Caribbean",
    bestMonths: ["November", "December", "January", "February", "March", "April"],
    goodFor: ["Couples", "Families", "Honeymoon", "All-inclusive"],
    avgBudget: "$1,200–$3,500 per couple",
    visaNotes: "No visa required for US citizens. Valid US passport required.",
    activities: ["Chichen Itza", "Isla Mujeres", "Cenote swimming", "Snorkeling", "Xcaret eco-park"],
    notes: "Best value all-inclusive destination. Wide range of resorts from budget to ultra-luxury.",
  },
  {
    id: "d2",
    name: "Punta Cana, Dominican Republic",
    region: "Mexico & Caribbean",
    bestMonths: ["November", "December", "January", "February", "March", "April", "May"],
    goodFor: ["Couples", "Families", "Groups", "Destination weddings"],
    avgBudget: "$1,500–$4,000 per couple",
    visaNotes: "No visa required for US citizens. Passport required. Tourist card included in most resort packages.",
    activities: ["Saona Island excursion", "Hoyo Azul lagoon", "Zip lining", "Dune buggy adventures", "Catamaran tours"],
    notes: "Outstanding for groups and destination weddings. Beaches Resort and Hard Rock are top properties.",
  },
  {
    id: "d3",
    name: "Jamaica",
    region: "Mexico & Caribbean",
    bestMonths: ["December", "January", "February", "March", "April"],
    goodFor: ["Couples", "Honeymoon", "Adults-only", "Adventure"],
    avgBudget: "$2,000–$5,000 per couple",
    visaNotes: "No visa required for US citizens. Passport required.",
    activities: ["Dunn's River Falls", "Blue Mountains", "Negril 7 Mile Beach", "ATV tours", "Bob Marley Museum"],
    notes: "Sandals and Couples resorts are top-tier. Montego Bay and Ocho Rios are primary resort areas.",
  },
  {
    id: "d4",
    name: "Alaska Cruise",
    region: "North America",
    bestMonths: ["May", "June", "July", "August", "September"],
    goodFor: ["Wildlife viewing", "Adventure", "Cultural", "Couples", "Multi-gen families"],
    avgBudget: "$3,000–$8,000 per couple",
    visaNotes: "No visa or passport required for US citizens (domestic sailing). Passport recommended.",
    activities: ["Glacier viewing", "Whale watching", "Helicopter flightseeing", "Dog sledding", "Gold panning"],
    notes: "Inside Passage and Gulf of Alaska itineraries most popular. Norwegian, Holland America, and Princess are top cruise lines.",
  },
  {
    id: "d5",
    name: "Santorini & Athens, Greece",
    region: "Europe",
    bestMonths: ["April", "May", "June", "September", "October"],
    goodFor: ["Honeymoon", "Couples", "Romantic", "Cultural", "Luxury"],
    avgBudget: "$5,000–$15,000 per couple",
    visaNotes: "No visa required for US citizens (up to 90 days). Passport required.",
    activities: ["Oia sunset", "Volcano boat tour", "Wine tasting", "Acropolis", "Cyclades island hopping"],
    notes: "Cave suites in Santorini are bucket-list worthy. Combine with Athens or other islands for full Greece experience.",
  },
  {
    id: "d6",
    name: "Walt Disney World, Orlando",
    region: "North America",
    bestMonths: ["January", "February", "September", "early December"],
    goodFor: ["Families", "Children", "Multi-gen", "Disney fans"],
    avgBudget: "$3,500–$10,000 per family",
    visaNotes: "No passport required for US citizens.",
    activities: ["Magic Kingdom", "EPCOT", "Hollywood Studios", "Animal Kingdom", "Water parks"],
    notes: "Visit January–February or September for lowest crowds. Stay on-property for early park access.",
  },
  {
    id: "d7",
    name: "Caribbean Cruise",
    region: "Mexico & Caribbean",
    bestMonths: ["October", "November", "December", "January", "February", "March", "April"],
    goodFor: ["First-time cruisers", "Families", "Groups", "Budget-friendly"],
    avgBudget: "$800–$3,000 per person",
    visaNotes: "Passport recommended. Some itineraries require passport book, not card.",
    activities: ["Beach days", "Snorkeling", "Jet skiing", "Historic port cities", "Shopping at port"],
    notes: "Eastern Caribbean (St. Thomas, St. Maarten, Puerto Rico) and Western Caribbean (Cozumel, Grand Cayman, Jamaica) are most popular.",
  },
  {
    id: "d8",
    name: "Hawaii",
    region: "North America",
    bestMonths: ["April", "May", "June", "September", "October"],
    goodFor: ["Honeymoon", "Luxury", "Adventure", "Families", "Corporate incentives"],
    avgBudget: "$4,000–$12,000 per couple",
    visaNotes: "No visa or passport required for US citizens.",
    activities: ["Luau", "Volcano National Park", "Road to Hana", "Snorkeling with manta rays", "Pearl Harbor"],
    notes: "Maui is most popular for couples. Oahu for history and nightlife. Kauai for nature. Big Island for volcano lovers.",
  },
];

export const dashboardStats: DashboardStats = {
  newLeads: 12,
  activeClients: 34,
  tripsInPlanning: 8,
  bookedTrips: 5,
  followUpsDue: 7,
  estimatedCommission: 4850,
  groupInquiries: 3,
  monthlyRevenue: [
    { month: "Jan", revenue: 8200, leads: 6 },
    { month: "Feb", revenue: 11500, leads: 9 },
    { month: "Mar", revenue: 9800, leads: 8 },
    { month: "Apr", revenue: 14200, leads: 11 },
    { month: "May", revenue: 13100, leads: 10 },
    { month: "Jun", revenue: 17800, leads: 14 },
  ],
};
