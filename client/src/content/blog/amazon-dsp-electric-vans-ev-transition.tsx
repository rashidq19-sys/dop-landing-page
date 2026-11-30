export default function AmazonDspElectricVansEvTransition() {
  return (
    <>
      <p>
        Amazon is pushing its UK delivery fleet toward electric vehicles, and DSPs are at the sharp end of that
        shift. The van you buy or lease next time may well have to be electric, and the operational consequences
        — where you charge, how you brief drivers, what cold weather does to your range — are real whether your
        station goes electric this year or next. This post sets out what to get ready for before the pressure
        arrives.
      </p>

      <h2>What Amazon's EV rollout means for UK DSPs in practice</h2>
      <p>
        Amazon has committed to operating a zero-emission delivery fleet as part of its Climate Pledge, and the
        programme is working its way through the UK DSP network progressively. As a DSP owner, the transition
        is unlikely to happen overnight: stations are typically converted in waves, and Amazon works with DSPs
        on fleet change timelines rather than demanding overnight replacement.
      </p>
      <p>
        What that means operationally is that most UK DSPs will run a mixed fleet for a period — some diesel
        vans, some EVs — before full electrification. Managing that hybrid period well is where most of the
        early operational problems crop up.
      </p>

      <h2>Charging infrastructure — who sorts it and what to expect</h2>
      <p>
        Charging is the most common source of confusion for DSPs entering the EV transition. A few things worth
        knowing early:
      </p>
      <ul>
        <li>
          <strong>Depot charging is typically arranged through Amazon or the station operator.</strong> DSPs
          generally do not purchase and install their own chargepoints — the station comes equipped. If you are
          at a leased depot without chargepoints, the conversation about installation needs to happen with your
          landlord and your OSM well before vans arrive.
        </li>
        <li>
          <strong>Charging overnight versus charging mid-shift.</strong> Most EV vans used in UK last-mile
          delivery have enough range for a standard round without a mid-shift top-up, but marginal routes —
          long rural runs, routes with heavy stop density in cold weather — may need a strategy for a depot
          return and partial charge mid-wave.
        </li>
        <li>
          <strong>En-route public charging carries liability questions.</strong> If a driver uses a public
          chargepoint and an incident occurs — payment dispute, vehicle damage in a charging bay — the question
          of who covers it needs to be in your driver policy before it happens. Most DSPs are advised against
          en-route public charging as a standard practice and treat it as an emergency fallback only.
        </li>
      </ul>

      <h2>Briefing drivers before their first EV shift</h2>
      <p>
        Drivers who have only driven diesel vans need a proper transition briefing — not because EVs are
        difficult to drive, but because the behaviours that cause problems are different from diesel. Cover
        these in your pre-EV induction:
      </p>
      <ul>
        <li>
          <strong>Regenerative braking.</strong> EV vans recover energy when you lift off the accelerator and
          during light braking. Drivers used to diesel coasting will find the van decelerates more aggressively
          on regen mode. A short familiarisation drive before the first delivery run avoids a jarring first
          morning.
        </li>
        <li>
          <strong>Range anxiety and the return-to-base buffer.</strong> Set a clear policy: return to station
          when the charge reads below a defined threshold (many DSPs use 15–20%). Drivers who try to squeeze
          out a few more stops risk getting stuck, which costs far more than the return trip.
        </li>
        <li>
          <strong>Cabin heating in winter.</strong> Heating an EV cabin draws significantly from the battery.
          Drivers should pre-condition the van on charge before departure rather than heating it on the road —
          most EV vans have an app or timer function for this.
        </li>
        <li>
          <strong>No engine noise at stops.</strong> EV vans are quiet. Drivers need to be more aware of
          pedestrians at kerbside delivery points, particularly around schools and high-footfall areas.
        </li>
      </ul>

      <h2>Cold weather range reduction and route planning</h2>
      <p>
        This is the operational variable that catches UK DSPs off guard most often. EV battery range drops in
        cold weather — at 0°C, real-world range on a commercial delivery van can be 20–30% lower than the
        manufacturer's rated figure. The drop is worse if the van has been sitting overnight in sub-zero
        temperatures and the battery has not been pre-conditioned.
      </p>
      <p>
        In practice this means routes that worked fine in October may need adjustment in January. The fix is to
        flag your longest routes and highest-mileage drivers going into autumn, and have a plan for splitting
        or shortening them in hard weather. It is a lot easier to adjust a rota proactively than to explain to
        Amazon why a wave returned incomplete because a van ran out of charge two miles from the last stop.
      </p>

      <h2>How running costs change from diesel</h2>
      <p>
        EV vans cost more upfront and less per mile to run. The rough picture for UK fleet operators:
      </p>
      <ul>
        <li>
          <strong>Energy costs.</strong> Charging overnight on a business electricity tariff typically costs
          between 25–35p per kWh. A typical medium-wheelbase delivery van has a usable battery of around
          50–70 kWh. That puts a full charge in the £15–£25 range — against £60–£80 of diesel for a
          comparable range on a 3.5t Transit-class van.
        </li>
        <li>
          <strong>Servicing costs.</strong> No oil changes, no exhaust, fewer moving parts in the drivetrain.
          Servicing intervals are longer and cheaper once the warranty period is established. Brake wear is
          also lower thanks to regenerative braking doing most of the deceleration work.
        </li>
        <li>
          <strong>Tyres.</strong> EV vans are heavier than their diesel equivalents. Tyre wear is higher, and
          using non-EV-rated tyres can affect range and handling. Budget for more frequent tyre replacement
          than on diesel, and check that your fleet insurer is aware of the vehicle specification.
        </li>
      </ul>

      <h2>Where DSPOps fits in</h2>
      <p>
        The core operational admin — daily van checks, driver scheduling, compliance documents and payroll —
        works the same whether your fleet is diesel or electric. DSPOps handles van inspections with photos
        from any phone browser, with an audit trail for owners; rota management so drivers set availability and
        the week assembles itself; and right-to-work, licence and vehicle MOT and insurance expiries tracked
        with automatic reminders. If you are running a mixed fleet during a transition, one platform covering
        both van types is simpler than separate tracking for each.
      </p>
      <p>
        If you want to see how your DSP's fleet and driver management looks inside DSPOps, you can{" "}
        <a href="#book-demo" className="text-brand font-semibold hover:underline">
          book a 20-minute demo
        </a>{" "}
        — we'll set it up with your data during the call.
      </p>
    </>
  );
}
