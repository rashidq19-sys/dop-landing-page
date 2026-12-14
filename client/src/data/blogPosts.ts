// Blog post registry. The `body` field references a component that renders
// the article body. Components live in client/src/content/blog/.
// When adding posts, also add an entry to client/public/sitemap.xml.

import type { ComponentType } from "react";
import AmazonDspFleetMaintenance from "@/content/blog/amazon-dsp-fleet-maintenance";
import AmazonAiVanInspectionDspDailyWalkaround from "@/content/blog/amazon-ai-van-inspection-dsp-daily-walkaround";
import AmazonDspElectricVansEvTransition from "@/content/blog/amazon-dsp-electric-vans-ev-transition";
import AmazonDspDriverRecruitment from "@/content/blog/amazon-dsp-driver-recruitment";
import HowToBuildDriverRotaAmazonDsp from "@/content/blog/how-to-build-driver-rota-amazon-dsp";
import AmazonDspDriverTrainingRequirements from "@/content/blog/amazon-dsp-driver-training-requirements";
import AmazonDspMarginManagement from "@/content/blog/amazon-dsp-margin-management";
import DvsaDailyWalkaroundCheckAmazonDsp from "@/content/blog/dvsa-daily-walkaround-check-amazon-dsp";
import AmazonDspContractRenewal from "@/content/blog/amazon-dsp-contract-renewal";
import AmazonDspDriverAccidentProcedure from "@/content/blog/amazon-dsp-driver-accident-procedure";
import DspVehicleInsuranceAmazonDsp from "@/content/blog/dsp-vehicle-insurance-amazon-dsp";
import AmazonDspQ4PeakPlanning from "@/content/blog/amazon-dsp-q4-peak-planning";
import AmazonDspWeeklyDriverInvoicing from "@/content/blog/amazon-dsp-weekly-driver-invoicing";
import ImproveAmazonCortexDpmoScore from "@/content/blog/improve-amazon-cortex-dpmo-score";
import ImproveCortexScorecard from "@/content/blog/improve-amazon-cortex-scorecard";
import AmazonCortexDcrScore from "@/content/blog/amazon-cortex-dcr-score";
import OnboardNewDriversAmazonDsp from "@/content/blog/how-to-onboard-new-drivers-amazon-dsp";
import ReduceDriverTurnoverAmazonDsp from "@/content/blog/reduce-driver-turnover-amazon-dsp";
import VanInspectionComplianceAmazonDsp from "@/content/blog/van-inspection-compliance-amazon-dsp";
import AmazonDspDriverBriefings from "@/content/blog/amazon-dsp-driver-briefings";
import DspRightToWorkLicenceChecks from "@/content/blog/dsp-right-to-work-licence-checks";
import ManageFuelVehicleCostsAmazonDsp from "@/content/blog/manage-fuel-vehicle-costs-amazon-dsp";
import ReduceDnrAmazonDsp from "@/content/blog/reduce-dnr-amazon-dsp";
import DspPayrollCortexLateChanges from "@/content/blog/dsp-payroll-cortex-late-changes";
import DspRotaPeakDeliverySeasons from "@/content/blog/dsp-rota-peak-delivery-seasons";
import AmazonDspCsatImprovement from "@/content/blog/amazon-dsp-csat-improvement";
import ManagingDriverAbsenceAmazonDsp from "@/content/blog/managing-driver-absence-amazon-dsp";
import DspDriverWorkingHoursUk from "@/content/blog/dsp-driver-working-hours-uk";
import ReduceMentorSafetyEventsAmazonDsp from "@/content/blog/reduce-mentor-safety-events-amazon-dsp";
import ManagingVanDamageClaimsAmazonDsp from "@/content/blog/managing-van-damage-claims-amazon-dsp";
import AmazonDspOperationalReview from "@/content/blog/amazon-dsp-operational-review";
import AmazonMicromobilityDspGuide from "@/content/blog/amazon-micromobility-dsp-guide";
import DspDriverPerformanceReviews from "@/content/blog/dsp-driver-performance-reviews";
import MixedFleetVanDriversBikeRidersDsp from "@/content/blog/mixed-fleet-van-drivers-bike-riders-amazon-dsp";

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle?: string; // overrides title in the <title> tag when set; title is always the H1
  description: string;
  excerpt: string;
  date: string; // ISO date
  readingMinutes: number;
  Body: ComponentType;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "amazon-dsp-fleet-maintenance",
    title: "Fleet maintenance scheduling for Amazon DSP vans: keeping your vehicles roadworthy",
    metaTitle: "Amazon DSP Fleet Maintenance: MOT, Servicing and Insurance for UK Operators",
    description:
      "How UK Amazon DSP owners can build a fleet maintenance schedule — service intervals, MOT tracking, insurance renewals and tyre checks — before a breakdown becomes a DCR event.",
    excerpt:
      "A van breakdown mid-route is a DCR event, not just an inconvenience. Here is how to build a fleet maintenance system that tracks service intervals, MOT expiry and insurance renewals without chasing spreadsheets.",
    date: "2026-12-14",
    readingMinutes: 5,
    Body: AmazonDspFleetMaintenance,
  },
  {
    slug: "amazon-ai-van-inspection-dsp-daily-walkaround",
    title: "Amazon AI van inspection and your daily walkaround: what UK DSPs still need to do themselves",
    metaTitle: "Amazon AI Van Inspection UK DSP: What Your Daily Walkaround Still Covers",
    description:
      "Amazon is rolling out AI van inspection in UK DSP operations. Here is why the DVSA daily walkaround obligation remains unchanged — and what records you still need to keep.",
    excerpt:
      "Amazon's AI van inspection captures exterior condition at station. It does not check tyres, lights or brakes, and it does not satisfy the DVSA daily walkaround requirement. Here is what UK DSPs still need to do themselves.",
    date: "2026-12-07",
    readingMinutes: 4,
    Body: AmazonAiVanInspectionDspDailyWalkaround,
  },
  {
    slug: "amazon-dsp-electric-vans-ev-transition",
    title: "Amazon DSP electric vans: preparing your UK operation for the EV transition",
    description:
      "What UK Amazon DSP owners need to know about transitioning to electric delivery vans — charging, driver briefings, cold-weather range and how running costs change.",
    excerpt:
      "Amazon is pushing UK DSPs toward electric fleets. Here is the operational playbook for charging infrastructure, driver induction, cold-weather range planning and running cost differences.",
    date: "2026-11-30",
    readingMinutes: 4,
    Body: AmazonDspElectricVansEvTransition,
  },
  {
    slug: "amazon-dsp-driver-recruitment",
    title: "Amazon DSP driver recruitment: how to advertise, screen and onboard drivers in the UK",
    metaTitle: "Amazon DSP Driver Recruitment: Advertise, Screen and Onboard UK Drivers",
    description:
      "How UK Amazon DSP owners can recruit drivers — writing effective job ads, screening candidates, collecting pre-start documents, and reducing offer-to-start drop-out.",
    excerpt:
      "Most DSP owners spend more time replacing drivers than retaining them. Here is the end-to-end recruitment process — from job ad to day one — that closes the gap before the rota feels it.",
    date: "2026-11-23",
    readingMinutes: 5,
    Body: AmazonDspDriverRecruitment,
  },
  {
    slug: "how-to-build-driver-rota-amazon-dsp",
    title: "How to build a driver rota at an Amazon DSP",
    metaTitle: "How to Build a Driver Rota at an Amazon DSP | UK Guide",
    description:
      "How UK Amazon DSP owners can build the weekly driver rota — collecting availability, compliance checks, standing rotas and last-minute cover without the Sunday spreadsheet.",
    excerpt:
      "Building the weekly rota takes hours when it should take minutes. Here is the end-to-end process — from route count to published rota — that replaces the spreadsheet and the WhatsApp thread.",
    date: "2026-11-16",
    readingMinutes: 4,
    Body: HowToBuildDriverRotaAmazonDsp,
  },
  {
    slug: "amazon-dsp-driver-training-requirements",
    title: "Amazon DSP driver training requirements: what UK operators must cover before day one",
    metaTitle: "Amazon DSP Driver Training Requirements: What UK Operators Must Cover",
    description:
      "What UK Amazon DSP owners must train drivers on before their first shift — Right to Work, licence, Mentor, walkaround checks and load security — and what records to keep.",
    excerpt:
      "Sending a driver onto the road before they are properly trained — and without records proving they were — is one of the fastest ways to put your DSP at risk. Here is what UK operators must cover and document.",
    date: "2026-11-09",
    readingMinutes: 4,
    Body: AmazonDspDriverTrainingRequirements,
  },
  {
    slug: "amazon-dsp-margin-management",
    title: "Amazon DSP margins: understanding the financials of a UK delivery operation",
    metaTitle: "Amazon DSP Margin Management: Fees, Costs and Where UK Operators Make Money",
    description:
      "How UK Amazon DSP owners can understand their weekly financial picture — route fees, driver pay, vehicle costs, and the margin leaks that compound quietly.",
    excerpt:
      "Most DSP owners understand their Cortex scorecard. Fewer have a clear picture of where the money goes each week. Here is the financial structure of a UK Amazon DSP and where operators most commonly lose margin.",
    date: "2026-11-02",
    readingMinutes: 5,
    Body: AmazonDspMarginManagement,
  },
  {
    slug: "dvsa-daily-walkaround-check-amazon-dsp",
    title: "DVSA daily walkaround checks: a practical guide for Amazon DSP owners",
    metaTitle: "DVSA Daily Walkaround Check: Amazon DSP Owner's Guide",
    description:
      "What a proper DVSA daily walkaround check covers, how to record it, and why poor inspection records cost UK Amazon DSP owners more than they expect.",
    excerpt:
      "Most DSPs do van checks. Far fewer have records that would hold up to an insurer or an Amazon auditor. Here is what a proper daily walkaround process looks like and why the documentation gap matters.",
    date: "2026-10-26",
    readingMinutes: 5,
    Body: DvsaDailyWalkaroundCheckAmazonDsp,
  },
  {
    slug: "amazon-dsp-contract-renewal",
    title: "Amazon DSP contract renewal: what Amazon looks for and how UK operators secure theirs",
    metaTitle: "Amazon DSP Contract Renewal: What Amazon Looks for and How to Secure Yours",
    description:
      "What Amazon evaluates in a DSP contract renewal — scorecard trends, compliance records, driver stability — and how UK operators build the audit trail before they need it.",
    excerpt:
      "Most DSP owners don't think about contract renewal until the conversation is already scheduled. By then, the preparation window has closed. Here is what Amazon looks at and how to have the evidence ready.",
    date: "2026-10-19",
    readingMinutes: 5,
    Body: AmazonDspContractRenewal,
  },
  {
    slug: "amazon-dsp-driver-accident-procedure",
    title: "On-road vehicle accidents at an Amazon DSP: what to do, what to report and what Amazon requires",
    metaTitle: "Amazon DSP Driver Accident Procedure: What to Do, Report and Document",
    description:
      "What UK Amazon DSP owners and drivers must do after an on-road accident — from scene actions and police obligations to Amazon notification, insurer reporting and driver welfare.",
    excerpt:
      "A driver calling from the side of the road is one of the hardest moments in DSP operations. Here is the step-by-step procedure for on-road accidents — from the scene to the insurance claim.",
    date: "2026-10-12",
    readingMinutes: 5,
    Body: AmazonDspDriverAccidentProcedure,
  },
  {
    slug: "dsp-vehicle-insurance-amazon-dsp",
    title: "DSP vehicle insurance: what cover UK Amazon DSP operators need",
    metaTitle: "Amazon DSP Vehicle Insurance UK: What Cover You Actually Need",
    description:
      "What insurance cover UK Amazon DSP operators need — hire-and-reward fleet, employer's liability, goods-in-transit — and how to manage renewals without anything lapsing.",
    excerpt:
      "Standard van insurance is not enough for a DSP. Here is the full cover a UK Amazon DSP needs, the named-driver versus any-driver trade-off, and how to keep renewals from lapsing quietly.",
    date: "2026-10-05",
    readingMinutes: 5,
    Body: DspVehicleInsuranceAmazonDsp,
  },
  {
    slug: "amazon-dsp-q4-peak-planning",
    title: "How to prepare your Amazon DSP for Q4 peak: the UK operator's checklist",
    metaTitle: "Amazon DSP Q4 Peak Planning: The UK Operator's Checklist",
    description:
      "How UK Amazon DSP owners can prepare for Black Friday and Christmas peak — driver recruitment, fleet servicing, rota cover, Cortex coaching and compliance admin.",
    excerpt:
      "The problems that surface in November were almost always visible in September. Here is the Q4 planning checklist that gets UK Amazon DSP owners ahead of the crunch rather than managing it.",
    date: "2026-09-28",
    readingMinutes: 5,
    Body: AmazonDspQ4PeakPlanning,
  },
  {
    slug: "amazon-dsp-weekly-driver-invoicing",
    title: "How weekly driver invoicing works at a UK Amazon DSP",
    metaTitle: "Weekly Driver Invoicing for Amazon DSPs: A UK Guide",
    description:
      "How UK Amazon DSP owners can run weekly driver invoicing — what each invoice should show, the weekly run step by step, and how to stop deductions and rate errors causing disputes.",
    excerpt:
      "Every driver needs an invoice that is right first time, every week. Here is how to run weekly driver invoicing as a repeatable process instead of a Sunday-night scramble.",
    date: "2026-09-23",
    readingMinutes: 5,
    Body: AmazonDspWeeklyDriverInvoicing,
  },
  {
    slug: "improve-amazon-cortex-dpmo-score",
    title: "How to improve your DPMO score on the Amazon Cortex scorecard",
    description:
      "What DPMO measures on your Amazon Cortex scorecard, which defect types move it most, and the practical steps UK DSP owners use to bring it down before Monday's number lands.",
    excerpt:
      "DPMO is the Cortex metric that feels the least fair — a handful of defects on a hundred-stop fleet can move your status overnight. Here is the per-driver playbook to fix it.",
    date: "2026-09-21",
    readingMinutes: 5,
    Body: ImproveAmazonCortexDpmoScore,
  },
  {
    slug: "mixed-fleet-van-drivers-bike-riders-amazon-dsp",
    title: "Van drivers and e-cargo bike riders in the same DSP: managing a mixed fleet without the chaos",
    metaTitle: "Mixed Fleet DSP: Managing Van Drivers and E-Cargo Bike Riders",
    description:
      "How UK Amazon DSP owners can manage van drivers and e-cargo bike riders together — rota structure, onboarding, pay and compliance for a mixed-fleet operation.",
    excerpt:
      "Van drivers and e-cargo bike riders run on different schedules, different onboarding checklists and different pay structures. Here is how to manage both without doubling your admin.",
    date: "2026-09-14",
    readingMinutes: 5,
    Body: MixedFleetVanDriversBikeRidersDsp,
  },
  {
    slug: "dsp-driver-performance-reviews",
    title: "How to run driver performance reviews at an Amazon DSP",
    description:
      "How UK Amazon DSP owners can structure driver performance reviews — what data to bring, how to run the conversation, and when a pattern requires formal action.",
    excerpt:
      "Performance reviews are one of the most avoided conversations in DSP management and one of the most effective when done well. Here is how to run them with the right data and the right structure.",
    date: "2026-09-14",
    readingMinutes: 5,
    Body: DspDriverPerformanceReviews,
  },
  {
    slug: "amazon-micromobility-dsp-guide",
    title: "Amazon micromobility: what e-cargo bikes and on-foot rounds mean for UK DSPs",
    metaTitle: "Amazon Micromobility for DSPs: E-Cargo Bikes & On-Foot Rounds",
    description:
      "What Amazon's micromobility rollout — electric cargo bikes, on-foot rounds and city hubs — actually changes for UK DSP owners, and how to run riders, walkers and van drivers without a second system.",
    excerpt:
      "Amazon is rolling out e-cargo bikes and on-foot rounds through UK micromobility hubs, and DSPs are running them. A bike round is not a small van round — here is what changes in your rota, payroll and compliance.",
    date: "2026-09-07",
    readingMinutes: 7,
    Body: AmazonMicromobilityDspGuide,
  },
  {
    slug: "amazon-dsp-operational-review",
    title: "How to prepare for an Amazon DSP operational review",
    description:
      "What Amazon looks at in a DSP operational review and how UK DSP owners can prepare their scorecard data, compliance documents, and fleet records ahead of time.",
    excerpt:
      "An Amazon operational review rewards operators who can produce evidence quickly, not ones who scramble. Here is what gets assessed and how to have everything ready.",
    date: "2026-09-07",
    readingMinutes: 5,
    Body: AmazonDspOperationalReview,
  },
  {
    slug: "managing-van-damage-claims-amazon-dsp",
    title: "How to manage van damage claims at an Amazon DSP",
    description:
      "How UK Amazon DSP owners can build a van damage reporting process — from pre-dispatch walkarounds to incident reports and insurance claims — to reduce costs and disputes.",
    excerpt:
      "Van damage is easy to ignore until the costs compound. Here is the end-to-end process that closes the gap between when damage happens and when anyone finds out about it.",
    date: "2026-08-31",
    readingMinutes: 5,
    Body: ManagingVanDamageClaimsAmazonDsp,
  },
  {
    slug: "reduce-mentor-safety-events-amazon-dsp",
    title: "How to reduce Mentor safety events at an Amazon DSP",
    description:
      "How UK Amazon DSP owners can reduce speeding, harsh braking, and distracted-driving events on Mentor — and lift the Safety score on their Cortex scorecard.",
    excerpt:
      "Mentor safety events are the most fixable numbers on your scorecard. Here is the per-event playbook that moves the FICO score inside two weeks.",
    date: "2026-08-24",
    readingMinutes: 5,
    Body: ReduceMentorSafetyEventsAmazonDsp,
  },
  {
    slug: "dsp-driver-working-hours-uk",
    title: "Managing driver working hours compliance at a UK Amazon DSP",
    description:
      "How UK Amazon DSP owners can manage Working Time Regulations compliance — from rest gaps and opt-outs to record-keeping and rota planning.",
    excerpt:
      "Working hours compliance is easy to overlook until a driver grievance or HMRC audit forces the issue. Here is what the rules actually require and how to build it into your rota process.",
    date: "2026-08-17",
    readingMinutes: 4,
    Body: DspDriverWorkingHoursUk,
  },
  {
    slug: "managing-driver-absence-amazon-dsp",
    title: "How to manage driver absence and last-minute callouts at an Amazon DSP",
    description:
      "How UK Amazon DSP owners can manage driver absences, build a reliable standby pool, and protect DCR when drivers call in sick at short notice.",
    excerpt:
      "A driver calling in sick at 5am can derail the whole wave. Here is how to build the rota buffer, standby pool, and callout policy that stops one absence becoming a DCR problem.",
    date: "2026-08-10",
    readingMinutes: 5,
    Body: ManagingDriverAbsenceAmazonDsp,
  },
  {
    slug: "amazon-dsp-csat-improvement",
    title: "How to improve CSAT at an Amazon DSP",
    description:
      "How UK Amazon DSP owners can improve their Customer Delivery Feedback (CDF) score on Cortex — through POD compliance, contact habits, and driver-level coaching.",
    excerpt:
      "Your CDF score is almost entirely driven by what happens in the last ninety seconds of each delivery. Here is how to identify the patterns and fix them before Monday's scorecard.",
    date: "2026-08-03",
    readingMinutes: 4,
    Body: AmazonDspCsatImprovement,
  },
  {
    slug: "dsp-rota-peak-delivery-seasons",
    title: "How to manage your DSP driver rota during Amazon peak delivery seasons",
    description:
      "How UK Amazon DSP owners can prepare their driver rota, staffing levels, and compliance checks for Amazon peak delivery seasons like Christmas and Prime Day.",
    excerpt:
      "Peak seasons mean more routes, more temporary drivers, and less time to fix mistakes. Here is how to build a rota process that holds up when the volume spikes.",
    date: "2026-07-27",
    readingMinutes: 5,
    Body: DspRotaPeakDeliverySeasons,
  },
  {
    slug: "dsp-payroll-cortex-late-changes",
    title: "How to handle DSP payroll when Cortex data changes late",
    description:
      "How UK Amazon DSP owners can protect their payroll process when Cortex stop credits and DNR reversals arrive after payroll has already been calculated and paid.",
    excerpt:
      "Cortex data does not always finalise when you expect it — and if your pay structure is tied to performance metrics, a late change means drivers were paid the wrong amount. Here is how to handle it.",
    date: "2026-07-20",
    readingMinutes: 5,
    Body: DspPayrollCortexLateChanges,
  },
  {
    slug: "reduce-dnr-amazon-dsp",
    title: "How to reduce DNRs at an Amazon DSP",
    description:
      "How UK Amazon DSP owners can identify the root causes of DNR claims, investigate driver patterns, and reduce Delivered Not Received rates on their Cortex scorecard.",
    excerpt:
      "A DNR means a customer says their parcel never arrived — even though Cortex says it was delivered. Here is how to investigate the patterns and fix the habits before they compound.",
    date: "2026-07-13",
    readingMinutes: 5,
    Body: ReduceDnrAmazonDsp,
  },
  {
    slug: "manage-fuel-vehicle-costs-amazon-dsp",
    title: "Managing fuel and vehicle costs as a UK Amazon DSP",
    description:
      "How UK Amazon DSP owners can track and reduce fleet running costs — from per-van fuel efficiency to preventive maintenance and peak-season readiness.",
    excerpt:
      "Fuel and vehicle costs are the second-largest DSP expense after payroll, but most operators only review them when it's too late. Here is how to stay ahead of them.",
    date: "2026-07-08",
    readingMinutes: 5,
    Body: ManageFuelVehicleCostsAmazonDsp,
  },
  {
    slug: "dsp-right-to-work-licence-checks",
    title: "Managing right-to-work checks and licence expiry for DSP drivers",
    description:
      "How UK Amazon DSP owners can track driver right-to-work documents and driving licence expiry dates — before they become an audit or insurance problem.",
    excerpt:
      "A lapsed visa or expired driving licence sitting unnoticed on your rota is a compliance exposure most DSPs only discover too late. Here is how to stay ahead of it.",
    date: "2026-06-29",
    readingMinutes: 5,
    Body: DspRightToWorkLicenceChecks,
  },
  {
    slug: "amazon-dsp-driver-briefings",
    title: "How to run effective driver briefings before a delivery wave",
    description:
      "How UK Amazon DSP owners can run a 10-minute pre-wave driver briefing that improves POD, CC, and DCR — without adding more meetings to the day.",
    excerpt:
      "Most DSP driver briefings are rushed and generic. A ten-minute structured briefing with yesterday's Cortex data does more for your scorecard than any retraining session.",
    date: "2026-06-22",
    readingMinutes: 5,
    Body: AmazonDspDriverBriefings,
  },
  {
    slug: "van-inspection-compliance-amazon-dsp",
    title: "Van inspection compliance: what Amazon audits and what DSPs miss",
    description:
      "What Amazon checks in a van inspection audit, where UK DSPs fall short on vehicle compliance, and how to build a daily walkaround routine that holds up under scrutiny.",
    excerpt:
      "Van inspections feel administrative until the day they aren't. Here is what Amazon audits, where most DSPs have gaps, and how to build a process that actually holds up.",
    date: "2026-06-15",
    readingMinutes: 5,
    Body: VanInspectionComplianceAmazonDsp,
  },
  {
    slug: "reduce-driver-turnover-amazon-dsp",
    title: "How to reduce driver turnover at an Amazon DSP",
    description:
      "Practical steps UK Amazon DSP owners can take to reduce driver churn — from structured 90-day onboarding to rota visibility and daily performance feedback.",
    excerpt:
      "Driver turnover is one of the most expensive problems a DSP can face. Here are the operational changes that keep drivers around long-term.",
    date: "2026-06-08",
    readingMinutes: 5,
    Body: ReduceDriverTurnoverAmazonDsp,
  },
  {
    slug: "how-to-onboard-new-drivers-amazon-dsp",
    title: "How to onboard new drivers at an Amazon DSP",
    description:
      "A step-by-step guide to onboarding new Amazon DSP drivers in the UK — right-to-work checks, licence verification, station induction, and the two-week follow-up routine.",
    excerpt:
      "Most DSP driver problems start in week one. Here is the compliance checklist and two-week routine that turns new starters into consistent performers.",
    date: "2026-06-01",
    readingMinutes: 5,
    Body: OnboardNewDriversAmazonDsp,
  },
  {
    slug: "amazon-cortex-dcr-score",
    title: "What is a good Amazon Cortex DCR score, and how do you improve it?",
    metaTitle: "Amazon Cortex DCR Score: What's Good and How to Improve It",
    description:
      "What DCR means on your Amazon Cortex scorecard, what counts as a good score, and the exact steps UK DSPs use to push it higher.",
    excerpt:
      "Your Amazon Cortex DCR score defines your week. Here's what counts as a good score, why it drops, and the per-driver playbook to fix it fast.",
    date: "2026-05-29",
    readingMinutes: 7,
    Body: AmazonCortexDcrScore,
  },
  {
    slug: "improve-amazon-cortex-scorecard",
    title: "How to improve your Amazon Cortex scorecard",
    description:
      "A practical guide for DSP owners on lifting DCR, DPMO, DNRs, POD, CC, and CDF — week by week.",
    excerpt:
      "Every Amazon DSP owner stares at the Cortex scorecard on Monday. Here's the per-metric playbook to actually move the numbers.",
    date: "2026-05-18",
    readingMinutes: 7,
    Body: ImproveCortexScorecard,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
