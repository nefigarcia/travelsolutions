/**
 * Mock AI functions — replace these with real LLM API calls (Claude, OpenAI, Gemini)
 * Each function mirrors the signature you'd use with a real API.
 */

export interface ItineraryInput {
  destination: string;
  departureCity: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: string;
  travelStyle: string;
  tripPurpose: string;
  hotelPreference: string;
  activityPreferences: string;
  foodPreferences: string;
  mustSee: string;
  thingsToAvoid: string;
  advisorNotes: string;
}

export interface ItineraryOutput {
  title: string;
  clientSummary: string;
  tripFit: string;
  days: { day: number; title: string; description: string }[];
  hotels: string[];
  activities: string[];
  dining: string[];
  transportation: string;
  budgetBreakdown: { category: string; amount: string }[];
  upsells: string[];
  advisorNotes: string;
  clientMessage: string;
}

export async function generateItinerary(input: ItineraryInput): Promise<ItineraryOutput> {
  await new Promise((r) => setTimeout(r, 1800));

  const nights = Math.max(
    1,
    Math.round((new Date(input.endDate).getTime() - new Date(input.startDate).getTime()) / 86400000)
  );

  return {
    title: `${nights}-Night ${input.travelStyle.charAt(0).toUpperCase() + input.travelStyle.slice(1)} Escape to ${input.destination}`,
    clientSummary: `Your clients are looking for a ${input.travelStyle} experience in ${input.destination} for ${input.travelers} traveler${input.travelers > 1 ? "s" : ""}. The trip purpose is ${input.tripPurpose}, and they're working with a budget of ${input.budget}. Key preferences include ${input.activityPreferences || "a mix of relaxation and exploration"}.`,
    tripFit: `${input.destination} is an excellent fit for this request. The destination offers direct flight options from ${input.departureCity}, world-class accommodations in the ${input.hotelPreference || "luxury"} category, and a strong selection of experiences aligned with the client's ${input.travelStyle} travel style. The ${input.budget} budget allows for a premium experience with room for meaningful upgrades.`,
    days: Array.from({ length: nights }, (_, i) => {
      const dayDescriptions = [
        { title: "Arrival & Welcome", description: `Arrive in ${input.destination} and transfer to your resort. Check in, refresh, and enjoy a welcome cocktail. Evening dinner at the resort's signature restaurant to settle in and celebrate the start of your trip.` },
        { title: "Full Resort Day", description: `Wake up to a gorgeous breakfast, then spend the day at the beach or pool. Afternoon spa treatment or leisure time. Sunset cocktails at the rooftop bar followed by a multi-course dinner.` },
        { title: "Local Exploration", description: `Morning guided excursion to explore the best local landmark or natural wonder. Authentic local lunch in the village. Afternoon at leisure — swim, shop, or simply relax. Casual beachfront dinner.` },
        { title: "Premium Experience Day", description: `Today is your bucket-list day. Private yacht, helicopter tour, or signature excursion. Return to resort for a relaxing afternoon. Celebrate with a special dinner — consider the chef's tasting menu or a private beach dinner setup.` },
        { title: "Leisure & Departure Prep", description: `Final morning at leisure. Enjoy one last breakfast with ocean views. Late checkout if available. Transfer to airport for departure with memories that will last a lifetime.` },
      ];
      return {
        day: i + 1,
        title: `Day ${i + 1}: ${dayDescriptions[i % dayDescriptions.length].title}`,
        description: dayDescriptions[i % dayDescriptions.length].description,
      };
    }),
    hotels: [
      `Top Pick: 5-star ${input.hotelPreference || "luxury resort"} with oceanfront rooms and all-inclusive amenities`,
      `Alternative: Boutique adults-only property — smaller, more intimate, excellent service`,
      `Budget Option: Well-rated 4-star resort with great beach access and optional dining plan`,
    ],
    activities: [
      `Private catamaran snorkeling tour (half-day)`,
      `Cultural city tour and local market visit`,
      `Couples spa treatment at resort`,
      `Sunset beach bonfire with private chef`,
      `Water sports: kayaking, paddleboarding, or windsurfing`,
    ],
    dining: [
      `${input.destination} signature resort fine-dining restaurant — reserve ahead`,
      `Local seafood restaurant recommended by concierge (authentic experience)`,
      `Beachfront casual lunch spot with fresh ceviche and cocktails`,
      `Private romantic dinner setup on the beach (+$150–220 add-on)`,
    ],
    transportation: `Round-trip flights from ${input.departureCity} to ${input.destination}. Private airport transfer recommended (approx. $45–65 each way). On-resort transportation included. Rental car optional for day excursions.`,
    budgetBreakdown: [
      { category: "Accommodations", amount: "55% of total budget" },
      { category: "Flights", amount: "20% of total budget" },
      { category: "Food & Dining", amount: "10% (if not all-inclusive)" },
      { category: "Excursions & Activities", amount: "8% of total budget" },
      { category: "Transfers & Ground Transport", amount: "4% of total budget" },
      { category: "Travel Insurance", amount: "3% of total budget" },
    ],
    upsells: [
      "Travel insurance — strongly recommended for international travel",
      "Private airport transfer — avoids taxi wait, more comfortable",
      "Room upgrade to oceanfront or suite category",
      "Romantic dinner package — private beach setup",
      "Couples spa treatment — book in advance for best availability",
      "Snorkeling or catamaran excursion",
    ],
    advisorNotes: `${input.advisorNotes || "No additional advisor notes."} Recommend confirming all excursion bookings at least 48 hours in advance. Check resort dress codes for dinner. Confirm dietary restrictions with property prior to arrival.`,
    clientMessage: `Hi! I'm so excited to share this draft itinerary for your upcoming trip to ${input.destination}. I've put together a plan that I think perfectly captures what you're looking for — a beautiful blend of relaxation, great food, and one memorable experience that you'll be talking about for years.

I've selected properties and activities that match your travel style and budget, and I've included a few upgrade options that can take the trip from wonderful to absolutely unforgettable.

Please take a look and let me know your thoughts! I'm happy to adjust the pace, swap out activities, or explore different hotel options. Once we finalize the details, I can get everything locked in and priced out for you.

Can't wait to make this happen!`,
  };
}

export interface CruiseInquiryInput {
  groupName: string;
  contactName: string;
  groupSize: number;
  cruiseLine: string;
  destination: string;
  travelMonth: string;
  budgetPerPerson: string;
  cabinPreference: string;
  occasion: string;
  notes: string;
}

export interface CruiseResponse {
  leadSummary: string;
  recommendedOptions: { option: string; description: string; priceRange: string }[];
  questionsToAsk: string[];
  clientResponse: string;
  followUpSchedule: { day: string; action: string }[];
  upsellIdeas: string[];
}

export async function generateCruiseResponse(input: CruiseInquiryInput): Promise<CruiseResponse> {
  await new Promise((r) => setTimeout(r, 1500));

  return {
    leadSummary: `${input.contactName} is organizing a ${input.groupName} cruise for approximately ${input.groupSize} travelers. The group is interested in ${input.destination} departing in ${input.travelMonth} with a budget of ${input.budgetPerPerson} per person. ${input.occasion ? `This is a special occasion: ${input.occasion}.` : ""} This is a strong group lead with high commission potential.`,
    recommendedOptions: [
      {
        option: `${input.cruiseLine || "Royal Caribbean"} — 7-Night Caribbean`,
        description: "Perfect fit for groups. Offers complimentary group amenities including cocktail reception and dedicated group coordinator.",
        priceRange: `${input.budgetPerPerson} per person (inside cabin) — ${input.budgetPerPerson} (balcony)`,
      },
      {
        option: `Norwegian Cruise Line — 7-Night Caribbean`,
        description: "Freestyle dining is great for large groups. Free at Sea promo adds significant value.",
        priceRange: "Comparable pricing with strong added value through included perks",
      },
      {
        option: `Carnival Cruise Line — 5 or 7-Night Caribbean`,
        description: "Most budget-friendly option. Fun atmosphere, perfect for social groups.",
        priceRange: "Best value per person for groups with mixed budget requirements",
      },
    ],
    questionsToAsk: [
      "Do all travelers have valid passports, or should we focus on closed-loop itineraries?",
      "Is there flexibility on the departure port (Miami, Port Canaveral, Port of Tampa)?",
      "Will the group want to dine together, or prefer flexible dining times?",
      "Are there any travelers with mobility limitations we should consider for cabin placement?",
      "What's the age range of the group — any children or seniors with special needs?",
      "Do you need meeting space or group event coordination onboard?",
    ],
    clientResponse: `Hi ${input.contactName},

Thank you so much for reaching out about your ${input.groupName} cruise! I specialize in group cruise bookings and I'm so excited to help you create an amazing experience for all ${input.groupSize} travelers.

Based on your preferred destination (${input.destination}) and travel window (${input.travelMonth}), I have some excellent options in mind that fit perfectly within your budget of ${input.budgetPerPerson} per person.

Here's what makes group cruising so special: most cruise lines offer complimentary group amenities — including welcome cocktail receptions, dedicated group coordinators, onboard credits, and sometimes even a free cabin for the group organizer!

I'd love to set up a quick 15-minute call to go over the options and answer a few quick questions to narrow down the perfect sailing. Would you be available this week or next?

Looking forward to making this incredible!

Warmly,
Your Creative Travel Advisor`,
    followUpSchedule: [
      { day: "Day 1", action: "Send initial response with options overview" },
      { day: "Day 3", action: "Follow up if no response — send cruise line comparison sheet" },
      { day: "Day 7", action: "Phone call to discuss details and answer questions" },
      { day: "Day 14", action: "Send formal group quote from top 2 cruise lines" },
      { day: "Day 21", action: "Soft close — remind of limited group availability" },
      { day: "Day 30", action: "Final follow-up — offer to book discovery call" },
    ],
    upsellIdeas: [
      "Travel insurance — critical for groups (individual policies for each traveler)",
      "Drink packages — significant savings vs. paying individually",
      "Pre/post cruise hotel stay for group gatherings",
      "Private group shore excursions — more fun, better pricing",
      "Specialty dining reservations for group dinner",
      "Onboard group photo package",
      "Airport transfer coordination for the full group",
    ],
  };
}

export interface FollowUpInput {
  clientName: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  tripType: string;
  bookingAmount: number;
}

export interface FollowUpSequence {
  steps: { timing: string; type: string; subject: string; message: string }[];
}

export async function generateFollowUpSequence(input: FollowUpInput): Promise<FollowUpSequence> {
  await new Promise((r) => setTimeout(r, 1000));

  return {
    steps: [
      {
        timing: "Immediately after booking",
        type: "Booking confirmation",
        subject: `Your ${input.destination} Trip is Confirmed!`,
        message: `Hi ${input.clientName}, great news — your trip to ${input.destination} is officially booked! I'm so excited for you. I'll be your dedicated travel advisor throughout this journey, so please reach out anytime with questions.`,
      },
      {
        timing: "7 days after booking",
        type: "Travel insurance reminder",
        subject: `Don't Forget to Protect Your ${input.destination} Trip`,
        message: `Hi ${input.clientName}, just a quick reminder to consider travel insurance for your upcoming trip. I can add a plan starting at just $${Math.round(input.bookingAmount * 0.05)} that covers cancellation, medical emergencies, and more.`,
      },
      {
        timing: "90 days before departure",
        type: "Excursion recommendation",
        subject: `Top Experiences to Book for ${input.destination}`,
        message: `Hi ${input.clientName}, your ${input.destination} trip is 3 months away — the perfect time to book any excursions before they sell out! I have some amazing recommendations personalized just for you.`,
      },
      {
        timing: "60 days before departure",
        type: "Document reminder",
        subject: `Travel Document Checklist for ${input.destination}`,
        message: `Hi ${input.clientName}, 60 days out is a great time to double-check your travel documents. Here's your personalized checklist for ${input.destination}...`,
      },
      {
        timing: "30 days before departure",
        type: "Final payment reminder",
        subject: `Final Payment Reminder for Your ${input.destination} Trip`,
        message: `Hi ${input.clientName}, your final payment is coming up! Please reach out if you have any questions about payment options.`,
      },
      {
        timing: "7 days before departure",
        type: "Packing tips",
        subject: `Your ${input.destination} Trip is ONE WEEK Away!`,
        message: `Hi ${input.clientName}, you're almost there! Here are my top packing tips for ${input.destination} to make sure you're perfectly prepared...`,
      },
      {
        timing: "1 day before departure",
        type: "Check-in reminder",
        subject: `See You Tomorrow! Last-Minute Tips for ${input.destination}`,
        message: `Hi ${input.clientName}, your adventure begins tomorrow! Don't forget to check in for your flight online, charge all devices, and confirm your transfer pickup time.`,
      },
      {
        timing: "3 days after return",
        type: "Welcome home + review",
        subject: `Welcome Home! How Was ${input.destination}?`,
        message: `Hi ${input.clientName}, welcome home! I hope ${input.destination} was everything you dreamed of. I'd love to hear all about it — and when you have a moment, a quick Google review would mean the world to us!`,
      },
      {
        timing: "30 days after return",
        type: "Future trip suggestion",
        subject: `What's Next? Your Next Adventure Awaits`,
        message: `Hi ${input.clientName}, I hope you're settling back in well after ${input.destination}! I've been thinking about where your next adventure should take you. Based on what you loved about this trip, I think you'd absolutely love...`,
      },
    ],
  };
}

export function generateClientSummary(client: {
  name: string;
  travelStyle: string[];
  budgetRange: string;
  favoriteDestinations: string[];
  notes: string;
}): string {
  return `${client.name} is a valued client who travels in the ${client.travelStyle.join(", ")} style with a typical budget of ${client.budgetRange}. Favorite destinations include ${client.favoriteDestinations.join(", ")}. ${client.notes} This client represents strong repeat booking potential and responds well to personalized recommendations.`;
}

export function generateUpsellSuggestions(trip: {
  tripType: string;
  destination: string;
  travelers: number;
  bookingAmount: number;
}): string[] {
  const baseUpsells = [
    "Travel insurance — Allianz Gold plan (approx. 5-7% of trip cost)",
    "Private airport transfers — cleaner, safer, stress-free arrival",
  ];

  const typeUpsells: Record<string, string[]> = {
    cruise: [
      "Drink package — saves significantly vs. paying per drink",
      "Specialty dining reservation",
      "Wi-Fi package for staying connected",
      "Shore excursions — book before departure for best availability",
      "Onboard spa treatment",
    ],
    all_inclusive: [
      "Room upgrade to oceanview or suite",
      "Romantic dinner package",
      "Couples or family spa treatment",
      "Private excursion or catamaran day trip",
      "Airport transfer upgrade (private vs. shared shuttle)",
    ],
    disney: [
      "Park Hopper add-on",
      "Disney Genie+ Lightning Lane access",
      "Character dining reservation",
      "Disney Dining Plan",
      "Bibbidi Bobbidi Boutique experience",
    ],
    honeymoon: [
      "Suite upgrade",
      "Couples massage",
      "Private beach dinner",
      "Champagne and flowers on arrival",
      "Sunset cruise or catamaran trip",
    ],
    destination_wedding: [
      "Room block upgrades for wedding party",
      "Welcome cocktail reception coordination",
      "Group excursion for guests",
      "Videography and photography add-on",
      "Post-wedding honeymoon extension",
    ],
  };

  return [...baseUpsells, ...(typeUpsells[trip.tripType] || typeUpsells.all_inclusive)];
}

export function generateEmailTemplate(type: string, data: Record<string, string>): string {
  const templates: Record<string, (d: Record<string, string>) => string> = {
    new_lead: (d) => `Hi ${d.clientName || "there"},\n\nThank you for reaching out about your trip to ${d.destination || "your dream destination"}! I'm so excited to help make this happen. I'll be in touch within 24 hours with personalized recommendations.\n\nWarmly,\n${d.advisorName || "Your Travel Advisor"}`,
    quote_followup: (d) => `Hi ${d.clientName || "there"},\n\nJust checking in on the quote I sent over for ${d.destination || "your trip"}. Have you had a chance to review it? I'm happy to answer any questions or make adjustments. Availability is limited, so I want to make sure we lock in the best pricing for you!\n\n${d.advisorName || "Your Travel Advisor"}`,
    review_request: (d) => `Hi ${d.clientName || "there"},\n\nI hope you're settling back in after your amazing trip! When you have a moment, a quick review would mean so much to our small business. It helps other travelers find us and takes less than 60 seconds.\n\nThank you so much,\n${d.advisorName || "Your Travel Advisor"}`,
  };

  const fn = templates[type] || templates.new_lead;
  return fn(data);
}
