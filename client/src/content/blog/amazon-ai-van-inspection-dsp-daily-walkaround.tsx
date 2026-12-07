export default function AmazonAiVanInspectionDspDailyWalkaround() {
  return (
    <>
      <p>
        Amazon has begun rolling out AI-powered van inspection through its Fleet Portal for UK
        Delivery Service Partners. The system — built with vehicle AI technology — captures exterior
        images of your vans automatically and flags damage without a human having to walk around the
        vehicle. For busy DSP owners, that sounds like a job crossed off the list. It is not. Here
        is what the technology does, what it does not do, and why your daily walkaround obligation
        remains entirely unchanged.
      </p>

      <h2>What Amazon's AI van inspection is designed to do</h2>
      <p>
        Amazon's automated inspection is a fleet-condition monitoring tool. It captures images of
        vehicles — typically at station entry and exit — and uses computer vision to identify
        exterior damage: dents, scrapes, cracks, missing parts. The goal is to track vehicle
        condition over time and attribute damage to specific operators or shifts.
      </p>
      <p>
        That is useful for Amazon. It helps them track damage across a large fleet without relying
        entirely on individual DSPs to self-report. It is not designed to replace the daily
        driver walkaround. The two serve different purposes and have different legal standing.
      </p>

      <h2>Why the daily walkaround is a legal obligation, not an Amazon requirement</h2>
      <p>
        The DVSA requirement for a daily walkaround check on goods vehicles exists under the Road
        Traffic Act and the operator licensing rules that apply to your fleet. This is a UK legal
        obligation on the operator — you — independent of anything Amazon requires.
      </p>
      <p>
        A daily check must include tyres, brakes, lights, mirrors, wipers, horn, fuel and oil
        levels, body condition, and load security. It must be completed by the driver before
        departure. It is not satisfied by an automated camera at the station gate, because:
      </p>
      <ul>
        <li>
          <strong>Cameras capture exterior condition at a point in time.</strong> They do not check
          whether tyres are at the right pressure, whether brake warning lights are showing, whether
          a wiper blade has split, or whether lights are working. Those checks require a person.
        </li>
        <li>
          <strong>The obligation is on the driver and the operator.</strong> If a vehicle is
          involved in an incident and you cannot show a completed pre-departure check, the
          liability question falls to you — not to Amazon's inspection system.
        </li>
        <li>
          <strong>Insurers require documented checks.</strong> Most commercial fleet insurers expect
          evidence of daily walkaround checks as a condition of cover. A camera log does not
          substitute for a signed driver record.
        </li>
      </ul>

      <h2>What Amazon's inspection means in practice for DSPs</h2>
      <p>
        The practical impact is that Amazon now has its own timestamped record of van condition at
        station. If a vehicle shows damage that you have not reported, you will be asked to explain
        when it happened and whether it was recorded. If your daily walkaround records are thorough,
        you can answer that question. If they are not, you cannot.
      </p>
      <p>
        Two scenarios where gaps become expensive:
      </p>
      <ul>
        <li>
          <strong>Damage that happened off-site.</strong> Amazon's camera captures a dent at
          station entry. You believe it happened in a customer car park the previous day. If your
          driver completed and submitted a walkaround with a photo of that damage before they left
          the previous morning, you have a timestamped record that the dent predates the station
          scan. Without it, the dispute is your word against the system.
        </li>
        <li>
          <strong>Damage that happened at the station.</strong> If a vehicle picks up a scrape in
          the station yard and you are not tracking van condition daily, you have no baseline to
          show when the damage first appeared. Amazon's log does; yours does not.
        </li>
      </ul>

      <h2>What your daily walkaround records need to show</h2>
      <p>
        A walkaround record that holds up under scrutiny — from Amazon, an insurer, or a DVSA
        roadside check — needs to show the following:
      </p>
      <ul>
        <li>The vehicle registration and driver name</li>
        <li>Date and time of the check</li>
        <li>Items checked, with a pass or defect recorded for each</li>
        <li>Photos of any existing damage, so the baseline is documented</li>
        <li>Driver signature confirming the vehicle was checked</li>
        <li>Owner acknowledgement for any defect reported</li>
      </ul>
      <p>
        A WhatsApp message or a verbal handover does not constitute a record. A paper sheet stored
        in the station office is a record, but it cannot be accessed remotely, is easy to lose, and
        is difficult to present quickly in an escalation.
      </p>

      <h2>The right relationship between your records and Amazon's</h2>
      <p>
        Think of Amazon's AI inspection and your daily walkaround as two overlapping but independent
        systems. Amazon's covers exterior condition at station. Yours covers everything else —
        mechanical checks, lights, tyres, driver-reported defects — plus a photographic baseline of
        condition before the van leaves your control.
      </p>
      <p>
        Where they overlap — exterior damage — your photo record is the more granular one. A
        timestamped phone photo from your driver at 6am, showing no damage, is a stronger document
        than the absence of a station scan entry.
      </p>
      <p>
        The operators who will find Amazon's AI inspection friction-free are the ones who have
        already built a daily walkaround habit. The operators who will find it uncomfortable are the
        ones whose current process is a rushed visual and no paperwork. Amazon's system will make
        the gap visible in a way it was not before.
      </p>

      <h2>Getting your process ready</h2>
      <p>
        If your current walkaround process does not produce a dated, signed record with photos, now
        is the right time to fix it. Three practical steps:
      </p>
      <ul>
        <li>
          <strong>Move from paper to phone.</strong> Phone-based checks produce a timestamped,
          geolocated photo record automatically. Paper checks require someone to file them.
        </li>
        <li>
          <strong>Photograph existing damage during every check, not just when something new
          appears.</strong> A consistent photographic baseline is what turns "Amazon's camera saw a
          dent" into "here is the driver photo showing that dent from fourteen days ago."
        </li>
        <li>
          <strong>Make defect reporting quick enough that drivers actually do it.</strong> A
          complicated form gets abandoned at 5:45am. A three-tap mobile check gets done.
        </li>
      </ul>

      <h2>How DSPOps supports daily van checks</h2>
      <p>
        DSPOps includes a van inspection app that runs in any phone browser — no separate app
        download required. Drivers complete their daily walkaround with photos and video, and the
        check creates a timestamped audit trail accessible to the owner. The platform also includes
        AI van damage detection, which flags new damage against the vehicle's photo history. If your
        current process relies on paper or a WhatsApp group, it is a direct replacement for both —
        and the records it produces are exactly the kind an insurer or Amazon dispute will ask for.
      </p>
      <p>
        You can see how the inspection module works in a{" "}
        <a href="#book-demo" className="text-brand font-semibold hover:underline">
          20-minute demo
        </a>{" "}
        — we can walk through a vehicle's inspection history live during the call.
      </p>
    </>
  );
}
