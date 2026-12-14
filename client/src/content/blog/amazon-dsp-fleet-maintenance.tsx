export default function AmazonDspFleetMaintenance() {
  return (
    <>
      <p>
        A delivery van that breaks down mid-route is not just an inconvenience. It is a missed wave, a DCR
        event, a driver stranded on a housing estate, and — if the van was running on an overdue MOT — a
        potential insurance problem. For UK Amazon DSPs managing ten, twenty, or thirty vans, fleet
        maintenance is one of the quieter operational risks: nothing goes wrong until it suddenly does, and
        by then it is expensive.
      </p>
      <p>
        Most DSP owners have some kind of maintenance process. Far fewer have one that runs without chasing
        garages, digging through spreadsheets, or discovering that a van's MOT expired three weeks ago while
        it was still on the road. Here is how to build a fleet maintenance system that holds up at scale.
      </p>

      <h2>Understand your service intervals before you schedule anything</h2>
      <p>
        Amazon DSP vans cover high mileage in short periods — often 70,000 to 100,000 miles in the first
        two years of operation. Standard consumer service intervals (12 months or 10,000 miles, whichever
        comes first) are therefore triggered by mileage rather than time for most active vans.
      </p>
      <p>
        Before building a maintenance calendar, confirm the manufacturer's service intervals for each van
        model in your fleet. Luton-bodied vans, cage vans, and standard panel vans often have different
        drivetrain specifications. Check the handbook for each type, not just the dominant model. You are
        looking for the full service schedule: oil and filter at every service, timing belt at a specified
        mileage, brake fluid change every two years regardless of mileage, tyre condition at every check.
      </p>

      <h2>Build a simple per-van maintenance record</h2>
      <p>
        You need one place per vehicle that shows:
      </p>
      <ul>
        <li>The vehicle registration and VIN</li>
        <li>Current mileage reading and the mileage at the last service</li>
        <li>Date and mileage of the next service due</li>
        <li>MOT expiry date</li>
        <li>Insurance expiry date</li>
        <li>Last tyre check and tread depth readings</li>
        <li>Any open defects from daily walkaround checks</li>
      </ul>
      <p>
        A spreadsheet works at five or six vans. At fifteen it becomes a maintenance job in itself to keep
        current. The practical test is whether your OSM can tell you, without asking, which van is due a
        service in the next three weeks. If that answer requires finding a spreadsheet, your system is
        already too slow.
      </p>

      <h2>Plan service time off road into the rota</h2>
      <p>
        A van booked in for a full service is unavailable for a day, sometimes two. If you are running at
        full fleet utilisation — every van dispatched every morning — a service booking creates a gap in
        the rota that can drop DCR if you have not planned cover.
      </p>
      <p>
        The practical fix is a rolling three-week maintenance forecast: know, three weeks out, which vans
        will need to come off road for a service or MOT, and build that into the rota plan before drivers
        are allocated to those vehicles. A van off road is predictable in advance; a breakdown mid-route is
        not.
      </p>
      <p>
        Establish a relationship with a local fleet garage before you need one urgently. Volume work from a
        DSP — regular services, tyres, and brake jobs — is attractive business for an independent garage,
        and many will offer collection-and-return for a fleet account. A same-day courtesy van helps if one
        of your drivers needs to bring a vehicle in without taking themselves off road for the day.
      </p>

      <h2>MOT expiry is an insurance condition, not just a legal one</h2>
      <p>
        Hire-and-reward fleet insurance policies typically require every vehicle to hold a valid MOT at all
        times it is on the road. A vehicle in an at-fault accident while operating on an expired MOT can
        result in the insurer refusing the claim — leaving the DSP owner facing the third-party liability
        directly.
      </p>
      <p>
        This means MOT expiry tracking is a financial risk management activity, not just an administrative
        one. Build a minimum 30-day forward buffer: know, four weeks before the MOT expiry date, that the
        van needs to be booked in for a pre-MOT check and then the test itself. Many garages are booked
        two to three weeks ahead for MOT slots, particularly in the autumn and winter period when other
        fleet operators are renewing. Leaving it to the week before the expiry date is not a buffer — it
        is a risk.
      </p>

      <h2>Insurance renewals compound the same problem</h2>
      <p>
        Fleet insurance policies that auto-renew can quietly increase in premium if you do not trigger the
        renewal conversation 60 to 90 days in advance. At that point, there is time to get comparison
        quotes and negotiate. Waiting until the renewal notice arrives — usually 30 days before — leaves
        you accepting whatever rate your insurer offers, because switching insurer inside 30 days with an
        active fleet is operationally difficult.
      </p>
      <p>
        Track the fleet insurance renewal date alongside individual vehicle MOT dates. The renewal
        conversation with your broker needs to include an accurate vehicle count, any new additions since
        the last policy, and the claims history from the year. Having that information ready before the
        conversation puts you in a stronger negotiating position.
      </p>

      <h2>Tyres are the highest-frequency maintenance item and the most skipped</h2>
      <p>
        Tyres on a high-mileage delivery van need checking every six to eight weeks, not at every annual
        service. At 100,000 miles a year, a van can go through two or three sets of rear tyres. Tread
        depth below the legal minimum (1.6mm across the central three-quarters of the tyre) is both a
        MOT fail and an insurance condition issue.
      </p>
      <p>
        Assign tyre checks to your pre-dispatch walkaround process, not just to service visits. A driver
        running daily walkaround checks should be recording tyre condition as part of the routine. This
        does not require specialist knowledge — a visual check and a tread depth gauge are enough to flag
        a tyre that needs replacing before it becomes a safety issue or a failed MOT.
      </p>

      <h2>How DSPOps helps with the tracking side</h2>
      <p>
        DSPOps compliance tools track vehicle MOT and insurance expiry dates across your fleet with
        automatic reminders, so expiries surface in the office view before they become a problem. If you
        want to see how that fits alongside your rota and driver compliance in a single dashboard, you can
        book a demo at{" "}
        <a href="/#book-demo" className="text-brand font-semibold hover:underline">
          dspops.app
        </a>
        .
      </p>
    </>
  );
}
