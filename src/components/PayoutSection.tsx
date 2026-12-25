export function PayoutSection() {
  return (
    <section id="payouts" className="py-10 border-b border-stone-200">
      <p className="text-xs font-medium text-stone-500 mb-2">Section 08</p>
      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
        Payout Processing &amp; Regional Methods
      </h2>
      <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-8 max-w-[68ch]">
        Ember Fall determines your available payout methods based on your verified region (India vs. outside India). We collect only the payment information necessary to fulfill the payout method you explicitly request. Payout details are never sold or shared for advertising purposes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#9A3412] mb-1.5">Domestic Region</p>
            <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3">
              India Users
            </h3>
            <p className="text-sm leading-relaxed text-stone-600 mb-5">
              Users residing in India may redeem eligible rewards exclusively through the following domestic payout channels:
            </p>
            <dl className="divide-y divide-stone-100 text-sm">
              <div className="py-2.5">
                <dt className="font-semibold text-stone-900">UPI Transfers</dt>
                <dd className="text-stone-600 mt-0.5 leading-relaxed">
                  Collects your Virtual Payment Address (UPI ID) and beneficiary name solely to disburse funds directly to your linked Indian bank account.
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="font-semibold text-stone-900">Domestic Indian Retail Vouchers</dt>
                <dd className="text-stone-600 mt-0.5 leading-relaxed">
                  Digital gift vouchers issued for Flipkart, Meesho, Shopsy, and Myntra. Your registered email address is used for voucher code delivery and confirmation.
                </dd>
              </div>
            </dl>
          </div>
          <p className="mt-5 pt-4 border-t border-stone-100 text-xs text-stone-500 leading-relaxed">
            No bank card numbers, CVVs, or UPI PINs are ever requested or stored by Ember Fall.
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#9A3412] mb-1.5">Cross-Border Region</p>
            <h3 className="font-serif text-xl font-semibold text-stone-900 mb-3">
              International Users (Outside India)
            </h3>
            <p className="text-sm leading-relaxed text-stone-600 mb-5">
              For users outside India, payouts are processed via <strong className="font-semibold text-stone-900">Direct Bank Transfer only</strong> to comply with cross-border remittance originating from India. We collect:
            </p>
            <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5 marker:text-stone-400">
              <li>Beneficiary full legal name</li>
              <li>Receiving bank name</li>
              <li>Account number, IBAN, or PIX key (as applicable to your country)</li>
              <li>Routing number, SWIFT / BIC code, sort code, or BSB code</li>
              <li>Email address (for transfer confirmation and receipt)</li>
              <li>Residential address (required for cross-border bank transfer compliance from India)</li>
            </ul>
          </div>
          <p className="mt-5 pt-4 border-t border-stone-100 text-xs text-stone-700 leading-relaxed">
            <strong className="font-semibold text-stone-900">Important exclusion:</strong> Ember Fall does <strong>not</strong> offer PayPal, Wise wallet transfers, or foreign retail gift cards for international users.
          </p>
        </div>
      </div>

      <p className="text-sm leading-[1.7] text-stone-600 mt-6 max-w-[68ch]">
        All payout records are transmitted over encrypted connections and used solely to complete the transfer, prevent fraudulent redemptions, and meet applicable foreign-exchange, taxation, and accounting regulations.
      </p>
    </section>
  );
}
