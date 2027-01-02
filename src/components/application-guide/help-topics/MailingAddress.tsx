import React from 'react'
import Link from 'next/link'
import Ext from './Ext'

const MailingAddress: React.FC = () => (
  <>
    <p>
      Your footer always shows your city and state. If you give a public street address on the
      application, we add it too. Use an office, a commercial mailbox or a rented office address,
      never a volunteer’s home.
    </p>
    <p>
      The street address is optional: many charities have no public office, and city and state are
      all donors need to see that you are a real, local organization. You may still want an address
      for state records, donor checks and official mail. Most charities need one for each: a
      registered agent for legal papers, and a mailbox for everything else.
    </p>

    <h2>Mailing address options</h2>
    <ul>
      <li>
        <strong>A volunteer’s home.</strong> Works at the very start, but it exposes someone’s home
        address on state records and looks informal.
      </li>
      <li>
        <strong>A USPS PO box.</strong> Cheap and private, but UPS and FedEx can’t deliver to it,
        and it can’t be your legal address. States want a street address, though some let you add a
        PO box for mail.
      </li>
      <li>
        <strong>A commercial mailbox</strong> (such as a UPS Store box). A real street address with
        a box number that accepts courier deliveries. Some states won’t accept it as a legal
        address, so ask yours first.
      </li>
      <li>
        <strong>A real office address</strong>, if you have one.
      </li>
      <li>
        <strong>A mail scanning plan with an office lease.</strong> Our pick is Northwest’s, for $99
        a year, and we suggest every charity plans on that cost. It opens and scans your mail, and
        gives you an office address with its own suite number, in{' '}
        <Ext href="https://www.northwestregisteredagent.com/business-address/virtual-office">
          25 states
        </Ext>
        . If yours isn’t one of them, such as Pennsylvania, put the $99 toward a local mailbox or
        office.
      </li>
      <li>
        <strong>A registered agent service.</strong> Our pick for your legal address, and only for
        legal filings. It is a different address from the office lease above. The service scans your
        legal and state mail and sends the scans to you. Keep it off your website, and don’t have
        checks or packages sent there.
      </li>
    </ul>

    <h2>Your address on Google Maps</h2>
    <p>
      Use a rented address on Google Maps only if your charity’s own people staff it. Otherwise list
      the area you serve and hide the address. Google doesn’t accept a PO box or a mailbox.
    </p>

    <h2>How a registered agent works</h2>
    <p>
      A registered agent receives legal papers and official state mail on your behalf in the states
      you choose, scans it, and notifies you, usually the same business day. Nothing important gets
      lost, and a board member’s home address stays off the public record.
    </p>
    <p>
      We recommend <strong>Northwest Registered Agent</strong> for its privacy practices, flat
      pricing and responsive mail scanning. It is a recommendation, not a requirement: any
      registered agent service is fine. In January 2027 it cost $125 a year for each state, with the
      first year included if Northwest sets up your nonprofit. Signing up also turns on its yearly
      state report filing, for $100 plus the state’s fee. You can cancel that part at any time and
      file the report yourself. The service also scans up to 10 pieces of regular mail a year. You
      pay extra to have the paper itself, such as a check, sent on to you. Its terms say that
      packages are generally refused.
    </p>
    <p>
      Your charity can get it through us for $70 a year instead of $125, before or after IRS
      approval, under our central Northwest account, so renewals and mail routing are handled
      consistently. Prefer to hold your own account? That works too, at Northwest’s price. Either
      way, ask us through our <Link href="/contact-us/">contact page</Link>.
    </p>

    <h2>Registering in more than one state</h2>
    <p>
      If your charity asks for donations in more than one state, you may need to register, and keep
      a registered agent, in each of them. Check each state’s charity registration rules before you
      start fundraising there.
    </p>
  </>
)

export default MailingAddress
