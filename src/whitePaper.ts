export type PaperTable = {
  headers: string[]
  rows: string[][]
}

export type PaperBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; table: PaperTable }
  | { type: 'note'; text: string }

export type PaperSection = {
  id: string
  nav: string
  title: string
  blocks: PaperBlock[]
}

export const whitePaperMeta = {
  kicker: 'White Paper v1.0',
  title: 'Tokenized Paradise: The Destination Layer for Real-World Assets',
  date: 'November 2026',
  seed: 'Seed Round: $100,000, raised through the WasLost token launch',
} as const

export const whitePaperSections: PaperSection[] = [
  {
    id: 'abstract',
    nav: 'Abstract',
    title: 'Abstract',
    blocks: [
      {
        type: 'p',
        text: 'The tokenization of real-world assets (RWA) has crossed $39 billion in on-chain value, yet real estate, the largest asset class on earth, represents less than 2% of it. The bottleneck is not technology or demand. It is the absence of a trusted bridge between physical property and on-chain ownership. WasLost is that bridge, built for the one property class with a pre-assembled community of buyers: exotic retreats, off-grid sanctuaries, and destination real estate. This paper outlines the market opportunity, the platform architecture, the token economy, and the use of a $100,000 seed round, raised through the WasLost token launch, to secure the first flagship property and prove the model end-to-end.',
      },
    ],
  },
  {
    id: 'problem',
    nav: 'Problem',
    title: '1. The Problem',
    blocks: [
      { type: 'h3', text: '1.1 Stranded Supply' },
      {
        type: 'p',
        text: 'Thousands of off-grid retreats, eco-sanctuaries, and destination properties exist worldwide. They share a common condition: they are chronically undercapitalized, invisible to distribution channels, and structurally unable to access modern capital formation. Traditional financing does not serve them. They are too small for institutional real estate funds, too unconventional for banks, and too illiquid for individual buyers.',
      },
      { type: 'h3', text: '1.2 Blocked Demand' },
      {
        type: 'p',
        text: 'Demand for these experiences has never been higher. North America alone added 15.7 million new glamping households over five years, and 34% of all new camping guests in 2024 identified as glampers, consumers paying premium prices specifically for off-grid nature experiences. The US glamping market is growing at 11.5% annually. Wellness and retreat travel is the fastest-growing segment in outdoor hospitality. Marriott, Hyatt, and Hilton have all entered outdoor accommodations within the last two years, validating the category at institutional scale.',
      },
      { type: 'h3', text: '1.3 The Missing Bridge' },
      {
        type: 'p',
        text: 'On the capital side, 67% of surveyed investors have invested or plan to invest in tokenized assets, with real estate their second most-preferred class. Tokenized real estate is projected to reach up to $3 trillion by 2030, or 15% of all real estate assets under management. Yet today, no platform connects the specific supply of destination properties with the specific demand of the people who visit them. The rails are being built for Treasuries and private credit. Nobody owns the destination layer.',
      },
    ],
  },
  {
    id: 'solution',
    nav: 'Solution',
    title: '2. The Solution',
    blocks: [
      {
        type: 'p',
        text: 'WasLost is a discovery, booking, and fractional-ownership platform for exotic locales, the destination layer for real-world asset tokenization.',
      },
      { type: 'h3', text: '2.1 The Database' },
      {
        type: 'p',
        text: 'The foundation of WasLost is proprietary, bottoms-up market research: a catalogue of 1,000 off-grid projects, retreats, and sanctuary developments built through direct founder relationships. Of these:',
      },
      {
        type: 'ul',
        items: [
          '500 active properties in various stages of development and operation',
          '300 founders who have expressed the need to raise capital and intend to do so through the platform',
        ],
      },
      {
        type: 'p',
        text: 'This database is not a list scraped from the internet. It is the result of years of direct engagement with the people building these properties: their capital gaps, their operational constraints, and their communities. It represents committed supply, a pipeline of issuers waiting for the rails.',
      },
      { type: 'h3', text: '2.2 The Platform' },
      {
        type: 'p',
        text: 'WasLost operates in three integrated layers:',
      },
      {
        type: 'p',
        text: 'Discovery. A curated marketplace where travelers find exotic locales: geodesic sanctuaries, jungle retreats, desert compounds, coastal refuges. Discovery drives traffic and builds the audience.',
      },
      {
        type: 'p',
        text: "Booking. A transactional layer where discovery converts to revenue. Guests book stays and properties earn income. WasLost captures transaction fees and, critically, gathers the demand data that makes each property's investment case empirical rather than speculative.",
      },
      {
        type: 'p',
        text: 'Ownership. A token layer where properties are backed by the community that loves them. Each property is held in a dedicated SPV (Special Purpose Vehicle), and the WasLost token ($LOST) gives holders a share in the income the network produces. Guests become holders. Holders become advocates. The flywheel turns.',
      },
      { type: 'h3', text: '2.3 The Flywheel' },
      { type: 'p', text: 'The three layers compound:' },
      {
        type: 'ol',
        items: [
          'Discovery attracts travelers',
          'Booking generates revenue and demand data',
          'Demand data de-risks the investment case',
          'The token converts guests into stakeholders',
          'Stakeholders promote the property to their networks',
          'Promotion drives discovery',
        ],
      },
      {
        type: 'p',
        text: 'Every property that completes this cycle becomes a reference for the next one. The first completed deal, a real property held in an SPV, backed by the community and producing yield, converts WasLost from a platform into the reference implementation for an entire asset class.',
      },
    ],
  },
  {
    id: 'market',
    nav: 'Market',
    title: '3. Market Opportunity',
    blocks: [
      { type: 'h3', text: '3.1 The RWA Wave' },
      {
        type: 'p',
        text: 'The tokenized RWA market tripled in twelve months and now exceeds $39 billion in distributed on-chain value, with roughly $360 billion more in represented value waiting to move. The growth is structural, not speculative: token standards are maturing, custody solutions are institutional-grade, and the infrastructure for putting real assets on-chain is well established.',
      },
      { type: 'h3', text: '3.2 Real Estate Is the Gap' },
      {
        type: 'p',
        text: "Despite being the world's largest asset class, real estate represents under 2% of on-chain RWA value. This is not a demand problem. It is a supply-side execution problem. Tokenizing a property requires due diligence, entity structuring, and a distribution channel. Most tokenization platforms have built the technology but neglected the sourcing. WasLost inverted the sequence: supply first, rails second.",
      },
      { type: 'h3', text: '3.3 The Destination Economy' },
      {
        type: 'p',
        text: 'The specific niche WasLost occupies, destination properties and experiential real estate, sits at the intersection of the fastest-growing segments in both travel and alternative investment:',
      },
      {
        type: 'table',
        table: {
          headers: ['Market', 'Growth Signal'],
          rows: [
            ['US glamping', '11.5% CAGR'],
            ['Wellness/retreat travel', 'Fastest-growing outdoor hospitality segment'],
            ['Tokenized real estate', 'Projected $1.3T to $3T by 2030'],
            ['RWA overall', 'Tripled in 12 months; $39B+ on-chain'],
            ['New glamping households (NA)', '15.7M added in 5 years'],
            ['Investor intent for tokenized assets', '67% invested or plan to invest'],
          ],
        },
      },
      { type: 'h3', text: '3.4 Competitive Position' },
      {
        type: 'p',
        text: "The billion-dollar RWA platforms are competing over Treasuries, private credit, and institutional real estate. None have aggregated destination-property supply or built the community layer that converts guests into holders. WasLost's moat is not technology. It is the database, the founder relationships, and the three-layer flywheel that no generalist platform is positioned to replicate.",
      },
    ],
  },
  {
    id: 'tokenomics',
    nav: '$LOST',
    title: '4. Tokenomics',
    blocks: [
      { type: 'h3', text: '4.1 The $LOST Token' },
      {
        type: 'p',
        text: '$LOST is the ownership and access token of the WasLost network. It does three things: it pays holders a share of network income, it gives holders time on site, and it routes value back into the platform and ecosystem that created it. Holding $LOST means holding a stake in the destination layer itself.',
      },
      { type: 'h3', text: '4.2 Supply and Allocation' },
      {
        type: 'p',
        text: 'Total supply is fixed at 1,000,000,000 $LOST.',
      },
      {
        type: 'table',
        table: {
          headers: ['Allocation', 'Share', 'Tokens', 'Terms'],
          rows: [
            ['Seed Token Launch', '10%', '100,000,000', 'Sold at $0.001 to raise $100,000'],
            ['Liquidity & Public Launch', '10%', '100,000,000', 'Paired liquidity and public distribution'],
            ['Property & Treasury Reserve', '25%', '250,000,000', 'Funds property acquisition; released by milestone'],
            ['Ecosystem & Community', '20%', '200,000,000', 'Guest rewards, founder onboarding, grants, partnerships'],
            ['Team', '20%', '200,000,000', '4-year vesting, 12-month cliff'],
            ['Advisors', '5%', '50,000,000', '2-year vesting'],
            ['Operating Reserve', '10%', '100,000,000', 'Platform operations; locked 12 months'],
          ],
        },
      },
      { type: 'h3', text: '4.3 Holder Dividends' },
      {
        type: 'p',
        text: 'Network income flows into the $LOST economy from three streams: booking fees, net operating income from WasLost-owned Sanctuaries, and listing and onboarding fees from property founders. Each quarter, that income is split as follows:',
      },
      {
        type: 'table',
        table: {
          headers: ['Destination', 'Share', 'Function'],
          rows: [
            ['Holder Dividends', '40%', 'Paid pro rata to staked $LOST holders'],
            ['Property & Treasury Fund', '30%', 'Acquires and improves the next Sanctuaries'],
            ['Buyback & Recycle', '20%', 'Market buybacks routed to the Ecosystem Pool'],
            ['Platform Operations', '10%', 'Product, team, and infrastructure'],
          ],
        },
      },
      {
        type: 'p',
        text: 'Dividends are paid to holders who stake. Staking is flexible, and longer lock periods earn a higher dividend weight.',
      },
      { type: 'h3', text: '4.4 Time on Site' },
      {
        type: 'p',
        text: 'Holding $LOST also unlocks time on the properties themselves. Staked holders accrue Stay Credits each quarter, redeemable for nights at WasLost Sanctuaries and discounted stays across the booking marketplace. Higher stake tiers receive priority booking windows, seasonal access, and early access to new Sanctuary openings.',
      },
      {
        type: 'table',
        table: {
          headers: ['Tier', 'Stake', 'Benefits'],
          rows: [
            ['Wanderer', 'Entry', 'Dividend share, booking discount'],
            ['Resident', 'Mid', 'Dividend share, annual Stay Credits, priority booking'],
            [
              'Owner',
              'Top',
              'Boosted dividend weight, expanded Stay Credits, first access to new Sanctuaries, governance voice',
            ],
          ],
        },
      },
      {
        type: 'p',
        text: 'Stays are paid for in Stay Credits or $LOST, so guests who use the product become holders who use the product more.',
      },
      { type: 'h3', text: '4.5 Value Redistribution' },
      {
        type: 'p',
        text: 'Token value does not leak out of the network. It cycles back into the platform and ecosystem:',
      },
      {
        type: 'ul',
        items: [
          'Buyback & Recycle. 20% of network income buys $LOST on the open market. Purchased tokens flow to the Ecosystem Pool rather than being sold back to the market.',
          'Ecosystem Pool. Recycled tokens fund guest rewards, founder onboarding, partnerships, and community grants, which grow discovery, bookings, and income.',
          'Stay Payments. $LOST spent on stays returns to the Ecosystem Pool, so usage recirculates supply instead of draining it.',
          'Property Reinvestment. 30% of income compounds into new Sanctuaries, expanding the asset base behind the token.',
        ],
      },
      {
        type: 'p',
        text: 'The result is a closed loop: more properties produce more bookings, more bookings produce more income, more income produces more dividends and buybacks, and a stronger token draws in more holders and founders.',
      },
      { type: 'h3', text: '4.6 Token Launch as the Raise Model' },
      {
        type: 'p',
        text: 'The seed round is the token launch. The 100,000,000 $LOST in the Seed Token Launch sell at $0.001 each, raising $100,000 and implying a $1,000,000 fully diluted valuation at launch. Seed buyers receive the same dividend and Stay Credit rights as every holder. Proceeds are deployed on the schedule in Section 6.',
      },
    ],
  },
  {
    id: 'technology',
    nav: 'Technology',
    title: '5. Technology Architecture',
    blocks: [
      { type: 'h3', text: '5.1 Principles' },
      {
        type: 'p',
        text: 'The technology stack is designed around three principles: use audited standards, minimize custom code, and keep the token layer, the property layer, and the platform layer independent so each can be verified and upgraded separately.',
      },
      { type: 'h3', text: '5.2 Stack Components' },
      {
        type: 'table',
        table: {
          headers: ['Layer', 'Function', 'Approach'],
          rows: [
            ['Discovery & Booking', 'Marketplace, search, reservations', 'Web application (existing database)'],
            ['Property Holding', 'Title and ownership of each Sanctuary', 'SPV per property'],
            ['Token', '$LOST issuance, staking, vesting', 'Audited standard token contracts'],
            ['Dividends & Buybacks', 'Income splits, payouts, recycling', 'Automated on-chain treasury contracts'],
            ['Stay Credits', 'Access and booking utility', 'Platform ledger tied to staked balance'],
            ['Reporting', 'Holder updates, income distribution', 'Platform dashboard'],
          ],
        },
      },
      { type: 'h3', text: '5.3 Why Not Custom' },
      {
        type: 'p',
        text: 'Custom smart contract development for a token economy typically requires 12-16 weeks and introduces unaudited attack surface. By using battle-tested, standard contract suites for the token, staking, and vesting, WasLost reduces technical risk and compresses the launch timeline to fit inside the 90-day execution window.',
      },
    ],
  },
  {
    id: 'seed',
    nav: 'Seed',
    title: '6. The Seed Round: $100,000',
    blocks: [
      { type: 'h3', text: '6.1 Purpose' },
      {
        type: 'p',
        text: 'The $100,000 seed is not a growth round. It is a proof round, sized precisely to complete one full cycle of the flywheel: secure a property, launch the marketplace, and launch the token. The output of this round is a recorded deed, a live marketplace, and a live token economy, the reference deal that makes everything after it fundable.',
      },
      { type: 'h3', text: '6.2 Allocation' },
      {
        type: 'table',
        table: {
          headers: ['Allocation', 'Amount', 'Purpose'],
          rows: [
            ['Entity & Closing', '$35,000', 'SPV formation, title work, closing costs, counsel'],
            [
              'Property Securing',
              '$30,000',
              'Due diligence (title, survey, perc, zoning, access), site work, option/LOI deposit',
            ],
            [
              'Marketplace MVP',
              '$20,000',
              'Discovery and booking layer shipped against existing 1,000-project database',
            ],
            [
              'Token Infrastructure',
              '$10,000',
              'Token, staking, and dividend contract configuration, audit of standard components, launch',
            ],
            ['Community Growth', '$5,000', 'Targeted acquisition of the holder and guest audience'],
          ],
        },
      },
      { type: 'h3', text: '6.3 90-Day Execution Plan' },
      { type: 'h3', text: 'Days 1-30: Lock the Target' },
      {
        type: 'ul',
        items: [
          'Score top 10-15 properties from the database against acquisition criteria',
          'Site visits and physical due diligence on top 3 candidates',
          'Execute LOI or purchase option with 60-90 day contingency window',
          'Begin SPV structuring in parallel',
        ],
      },
      {
        type: 'note',
        text: 'Month-end deliverable: flagship property under contract, SPV in progress.',
      },
      { type: 'h3', text: 'Days 31-60: Prove the Dirt' },
      {
        type: 'ul',
        items: [
          'Full due diligence: title commitment, survey, perc/soil testing, zoning confirmation, access/easement verification, back-tax check',
          'SPV formed; token economy and launch plan finalized',
          'Marketplace MVP live with first listings and user signups',
          'Banking and treasury accounts opened',
        ],
      },
      {
        type: 'note',
        text: 'Month-end deliverable: diligence cleared, SPV formed, marketplace live.',
      },
      { type: 'h3', text: 'Days 61-90: Close and Launch' },
      {
        type: 'ul',
        items: [
          'Exercise option; close property into SPV; record deed',
          'Deploy $LOST token, staking, and dividend contracts; complete the seed token launch',
          'Open Stay Credits and holder tiers',
          'Build the holder base from marketplace signups and community channels',
        ],
      },
      {
        type: 'note',
        text: 'Day-90 deliverable: deed recorded in SPV, $LOST live, dividend and Stay Credit system running, holder base built.',
      },
      { type: 'h3', text: '6.4 What the Seed Buys' },
      {
        type: 'p',
        text: 'At the end of 90 days, WasLost will hold:',
      },
      {
        type: 'ol',
        items: [
          'A recorded deed: the first WasLost Sanctuary, owned by a legally formed SPV',
          'A live token economy: $LOST issued, staking open, dividends and buybacks wired to network income',
          'A live marketplace: generating revenue, user data, and demand signals',
          'A working time-on-site product: Stay Credits redeemable at the first Sanctuary',
          "A holder community: drawn from the platform's own user base",
        ],
      },
      {
        type: 'p',
        text: 'This is the reference deal. It proves the model works, the demand is real, and the flywheel turns. Every subsequent property, from the 500 active projects and 300 founders already in the pipeline, replicates this template with decreasing cost and increasing speed.',
      },
    ],
  },
  {
    id: 'horizon',
    nav: 'Horizon',
    title: '7. The Horizon',
    blocks: [
      { type: 'h3', text: '7.1 Three Years Out' },
      {
        type: 'p',
        text: 'By 2029, the infrastructure for tokenized real estate will be commodity. Wrappers will be templated and custody will be institutional. The question will not be whether properties can be tokenized but which properties are worth tokenizing, and who controls the supply.',
      },
      {
        type: 'p',
        text: "WasLost's answer is the destination layer: the platform where the world finds exotic locales, books them, and holds a piece of them. The 1,000-project database becomes the supply pipeline. The 300 founders become the first onboarding class. The booking marketplace becomes the demand funnel. The first Sanctuary becomes the deal every future property copies.",
      },
      { type: 'h3', text: '7.2 Beyond the Horizon' },
      {
        type: 'p',
        text: 'The long-term vision extends past individual properties into community-governed networks of sanctuaries, a DAO layer where token holders participate in acquisition decisions, property management priorities, and the expansion of the WasLost network. The platform evolves from a marketplace into an ecosystem: a distributed, community-owned portfolio of the world\'s most extraordinary places.',
      },
      { type: 'h3', text: '7.3 Why Now' },
      { type: 'p', text: 'Three forces converge in this moment:' },
      {
        type: 'ul',
        items: [
          'The rails are ready. Tokenization infrastructure is mature, standard, and fast. What took six months now takes six weeks.',
          'The demand is proven. Millions of paying guests, two-thirds of investors primed for tokenized real estate, institutional hotel brands validating the category.',
          'The supply is waiting. 500 active properties, 300 founders ready to raise, and zero competing platforms aggregating them.',
        ],
      },
      {
        type: 'p',
        text: 'The window between "the rails are ready" and "the market is obvious" is where seed-stage returns live. That window is open now.',
      },
    ],
  },
  {
    id: 'risks',
    nav: 'Risks',
    title: '8. Risk Factors',
    blocks: [
      { type: 'h3', text: '8.1 Market Risk' },
      {
        type: 'p',
        text: 'The glamping and retreat market, while growing, is subject to macroeconomic cycles and consumer discretionary spending. Mitigation: diversified property pipeline across geographies and price points; booking revenue provides cash flow independent of the token.',
      },
      { type: 'h3', text: '8.2 Execution Risk' },
      {
        type: 'p',
        text: 'The 90-day plan is aggressive. Mitigation: parallel workstreams (diligence, product, and token run simultaneously), option-based property securing (capital is not at risk until diligence clears), and standard rather than custom technology.',
      },
      { type: 'h3', text: '8.3 Token Risk' },
      {
        type: 'p',
        text: 'Token prices are volatile, and dividends depend on network income, which is not guaranteed. Mitigation: income-backed dividends, buybacks that recycle value into the ecosystem, vesting on team and advisor allocations, and audited standard contracts.',
      },
      { type: 'h3', text: '8.4 Liquidity Risk' },
      {
        type: 'p',
        text: 'Property is illiquid by nature, and early token markets can be thin. Mitigation: seeded launch liquidity, clear communication of staking and lock terms, and deeper market integration as the network grows.',
      },
    ],
  },
  {
    id: 'conclusion',
    nav: 'Conclusion',
    title: '9. Conclusion',
    blocks: [
      {
        type: 'p',
        text: 'WasLost finds exotic locales and offers tokenized paradise. The supply is catalogued. The demand is measured. The rails are built. The founders are waiting. The only missing piece is the first deed, and that is what $100,000 secures.',
      },
      {
        type: 'p',
        text: 'This is not a bet on a technology that might work. It is an investment in a bridge between two proven markets, destination travel and tokenized real estate, that have never been connected. The company that connects them first owns the layer. Everything after the first deal is acceleration.',
      },
      {
        type: 'note',
        text: 'WasLost: Tokenized Paradise. November 2026.',
      },
    ],
  },
]
