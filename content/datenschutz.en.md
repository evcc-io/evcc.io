# Privacy Policy

## 1. Privacy at a Glance

### General Information

The following notes provide a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can personally identify you. For detailed information on data protection, please refer to our privacy policy listed below this text.

### Data Collection on This Website

#### Who is Responsible for Data Collection on This Website?

Data processing on this website is carried out by the website operator. You can find their contact details in the "Notice Concerning the Responsible Party" section of this privacy policy.

#### How Do We Collect Your Data?

Your data is collected in part by you providing it to us. This could, for example, be data that you send us via email.

Other data is collected automatically when you visit the website by our IT systems. This is primarily technical data (e.g., internet browser, operating system, or time of page access). This data is collected automatically as soon as you enter this website.

#### What Do We Use Your Data For?

Part of the data is collected to ensure error-free provision of the website. Other data may be used to analyze your user behavior.

#### What Rights Do You Have Regarding Your Data?

You have the right at any time to receive information free of charge about the origin, recipient, and purpose of your stored personal data. You also have the right to request the correction or deletion of this data. If you have given consent to data processing, you can revoke this consent at any time for the future. You also have the right to request restriction of the processing of your personal data under certain circumstances. Furthermore, you have the right to lodge a complaint with the competent supervisory authority.

You can contact us at any time regarding this and other questions about data protection.

## 2. Hosting

### GitHub Pages

This website is hosted on servers of [GitHub Inc.](https://www.github.com/), 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA.

When you visit this website, GitHub automatically collects technical information in server log files that your browser automatically transmits. This includes:

- IP address
- Browser type and browser version
- Operating system used
- Referrer URL (previously visited page)
- Date and time of access

This data is collected by GitHub for security and stability purposes and serves the technical provision of the website. The legal basis for processing is Art. 6 para. 1 lit. f GDPR (legitimate interest in the technical provision and security of the website).

Since GitHub is based in the USA, personal data is transferred to a third country. GitHub has committed to EU standard contractual clauses. For more information, see the [GitHub Privacy Policy](https://docs.github.com/en/github/site-policy/github-privacy-statement) and the [GitHub Data Protection Addendum](https://docs.github.com/en/site-policy/privacy-policies/github-data-protection-agreement).

The collected data is stored and processed by GitHub in accordance with their privacy policy. We do not have direct access to these server log files.

### Community Telemetry Display

The homepage displays a live widget showing aggregated statistics from the evcc community (e.g., total charging power, number of active users, solar share). This data is provided by our own service api.evcc.io.

When loading this display, no personal data is collected or transmitted from you as a website visitor. The widget exclusively shows anonymized, aggregated data from participating evcc users who have voluntarily opted into the telemetry program. For more information about telemetry participation for evcc users, see our [documentation](https://docs.evcc.io/en/reference/configuration/telemetry).

### Optimizer Service (optimizer.evcc.io)

evcc offers an optional optimizer feature that makes cost-optimal decisions for your energy system. When you enable the optimizer in the user interface, the following data is transmitted to our service `optimizer.evcc.io`:

- Forecast data: solar yield, electricity prices, feed-in tariffs
- Historical data: your household's typical consumption profile
- Current state: battery state of charge, connected vehicles, heating demand

The service is hosted on Microsoft Azure in a German data centre. No data is transferred to third countries. Optimisation requests are not stored. The transmitted data is used solely to calculate the optimisation result and discarded afterwards.

The optimizer is only active when you explicitly enable it in the user interface. Usage requires an active [sponsorship](https://docs.evcc.io/en/sponsorship). The legal basis for processing is Art. 6 para. 1 lit. a GDPR (consent through actively enabling the feature).

#### Plan Explanation (AI)

When you click "Explain plan", the plan with the data listed above, the names of your vehicles, charging points and batteries, and the language of the user interface are transmitted to `optimizer.evcc.io`. The service has the explanation written by a language model (Azure OpenAI by Microsoft). Processing takes place exclusively in the EU. Microsoft acts as a processor under the [Microsoft Data Protection Addendum](https://aka.ms/dpa) and does not use the data for training. Microsoft checks requests for abuse automatically. Only when abuse is suspected are individual requests and responses stored in the EU, where authorised Microsoft employees in the European Economic Area may review them. We do not store the explanation. The legal basis is Art. 6 para. 1 lit. a GDPR (consent by clicking "Explain plan").

#### Feedback on Explanations

Only when you rate an explanation with "Helpful? Yes / No" do we store: the plan as the language model saw it, the explanation, your rating and your optional comment, language, model and prompt version, the number of processed tokens, some characteristics of the plan (e.g. time span, number of vehicles and batteries, strategy) and a pseudonym of your sponsor account (a hash value, not the account itself). We use this data to improve the explanations. Please do not write personal data into the comment.

The data is stored on Microsoft Azure in a German data centre and deleted automatically after 12 months. The legal basis is Art. 6 para. 1 lit. a GDPR (consent by submitting the rating). You can withdraw your consent at any time and request the deletion of your ratings; the pseudonym lets us find your entries.

Alternatively, you can run the optimizer locally to avoid data transmission entirely. Plan explanations are then only available with your own Azure OpenAI access. For more information, see our [documentation](https://docs.evcc.io/en/features/optimizer#technical).

### Remote Access Service (*.evcc.cloud)

evcc offers an optional remote access feature that makes your local evcc instance reachable over a personal domain on `evcc.cloud`. When you enable remote access in the user interface, your local instance opens a persistent encrypted connection to our service `*.evcc.cloud`.

The following data is processed and stored during registration:

- The randomly assigned domain
- A hash of the connection token
- An identifier of your sponsorship (GitHub username or email address)
- Timestamps of registration and of the last connection

During operation, the service forwards HTTP requests from authorised clients through the tunnel to your local evcc instance. The service only relays the traffic and does not store request content. Authentication of access (passwords) happens exclusively on your local evcc instance; no credentials are stored on the service. Technical logs of connection and registration events are collected to ensure reliable operation and deleted after 30 days.

The service runs on Microsoft Azure; registration data is stored in a German data centre. Traffic is routed through Microsoft's global infrastructure. Microsoft has committed to EU standard contractual clauses. For more information, see the [Microsoft Data Protection Addendum](https://aka.ms/dpa).

Remote access is only active when you explicitly enable it in the user interface. Usage requires an active [sponsorship](https://docs.evcc.io/en/sponsorship). The legal basis for processing is Art. 6 para. 1 lit. a GDPR (consent through actively enabling the feature).

When you disable remote access, the association between sponsorship and domain is retained so you can reuse the same domain when re-activating. You can request deletion of the registration data at any time by emailing info@evcc.io. Deleted data may remain in backups for up to 90 days.

For more information, see our [documentation](https://docs.evcc.io/en/features/remote-access).

### Sponsor Token Validation (sponsor.evcc.io)

If you have configured a sponsor token, your local evcc instance validates it against our service `sponsor.evcc.io` when starting. The following data is transmitted:

- The sponsor token
- An anonymized machine identifier (a one-way hash of the device identifier; it is independent of the telemetry identifier and cannot be linked to it)

To detect misuse and sharing of sponsor tokens, we record which devices a token is used on. The following data is stored:

- Timestamp
- Email address or GitHub username associated with the token
- Type of sponsorship
- A hash of the token
- The anonymized machine identifier

The machine identifier is used solely for this purpose and not combined with any other data.

The service is hosted on servers of [Fly.io Inc.](https://fly.io/), USA; the data is stored in a data centre within the EU. Fly.io has committed to EU standard contractual clauses. For more information, see the [Fly.io Privacy Policy](https://fly.io/legal/privacy-policy/).

The legal basis for processing is Art. 6 para. 1 lit. f GDPR (legitimate interest in preventing misuse of the sponsorship service). The data is stored as long as required for misuse detection and deleted afterwards. You can request deletion at any time by emailing info@evcc.io.

### Site Location and Coordinates (third-party services)

In evcc you can optionally set the location of your site. It is stored only in your local evcc instance and is not transmitted to us. Two aids for entering it load data from third-party services, directly from your browser:

- Address search: the text you type and the language of the user interface are sent to the geocoding service [Photon](https://photon.komoot.io), operated by komoot GmbH, Germany. Coordinates you enter directly are not sent.
- Map: the map section is loaded from the tile servers of the [OpenStreetMap Foundation](https://osmfoundation.org/), United Kingdom. The requested map section reveals the approximate location.

As with any request on the internet, both services receive your IP address. No request is made until you type an address or open the map. We do not receive any of this data. The respective provider is responsible for the processing, see the [komoot privacy policy](https://www.komoot.com/privacy) and the [OpenStreetMap Foundation privacy policy](https://osmfoundation.org/wiki/Privacy_Policy).

As long as no location is set, evcc suggests approximate coordinates when you set up a tariff or forecast that needs them. For this, your local evcc instance sends a request to the service [ip-api.com](https://ip-api.com/), which derives an approximate position from your public IP address. The request is not encrypted. According to the provider, the IP address is kept in memory for up to one minute and not stored beyond that, see the [ip-api.com legal notice](https://ip-api.com/docs/legal). We do not receive any of this data.

## 3. Payment Processing for evcc Sponsorship (creem.io)

When you purchase an evcc sponsorship, payment processing is handled by our payment service provider creem.io, a service of Armitage Labs OÜ, Telliskivi Street 57b/1, Tallinn 10412, Estonia.

### Data Processing by creem.io

When purchasing a sponsorship, the following data is transmitted to and processed by creem.io:
- Name and email address
- Payment information (depending on the chosen payment method)
- Billing address
- IP address
- Purchase date and time
- Type of sponsorship purchased (monthly, yearly, lifetime)

creem.io acts as our Merchant of Record and is responsible for:
- Secure payment processing
- Collection and remittance of VAT
- Invoice generation and delivery
- Management of recurring payments (for subscriptions)

### Legal Basis

Processing is based on Art. 6 para. 1 lit. b GDPR for the fulfillment of the purchase contract for your evcc sponsorship.

### Data Sharing with Us

creem.io transmits the following data to us as the provider of evcc sponsorship:
- Name and email address
- Type of sponsorship purchased
- Purchase date
- Sponsor token

We need this data for:
- Activation and validation of your sponsor token
- Communication regarding your sponsorship
- Compliance with tax record retention requirements

### Storage Duration

We store sponsorship-related data:
- For active subscriptions: for the duration of the subscription plus statutory retention periods
- For lifetime sponsorships: permanently to validate your sponsorship eligibility
- Tax-relevant data: 10 years according to commercial and tax regulations

### Revocation and Cancellation

You can cancel recurring sponsorships at any time through the creem.io portal at https://www.creem.io/portal/. Cancellation becomes effective at the end of the current billing period.

For more information about data protection at creem.io, see the [creem.io Privacy Policy](https://www.creem.io/privacy).

## 4. General Information and Mandatory Information

### Data Protection

The operators of these pages take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with statutory data protection regulations and this privacy policy.

When you use this website, various personal data is collected. Personal data is data with which you can be personally identified. This privacy policy explains what data we collect and what we use it for. It also explains how and for what purpose this happens.

We point out that data transmission over the Internet (e.g., when communicating via email) can have security gaps. Complete protection of data from access by third parties is not possible.

### Notice Concerning the Responsible Party

The responsible party for data processing on this website is:

evcc open source GbR\
Neuenkirchener Str. 23a\
49593 Bersenbrück\
Germany

Email: info@evcc.io

The responsible party is the natural or legal person who alone or jointly with others decides on the purposes and means of processing personal data (e.g., names, email addresses, etc.).

### Storage Duration

Unless a more specific storage period has been specified within this privacy policy, your personal data will remain with us until the purpose for data processing no longer applies. If you assert a legitimate request for deletion or revoke consent for data processing, your data will be deleted unless we have other legally permissible reasons for storing your personal data (e.g., tax or commercial retention periods); in the latter case, deletion will occur after these reasons cease to apply.

### Revocation of Your Consent to Data Processing

Many data processing operations are only possible with your express consent. You can revoke consent you have already given at any time. The legality of data processing carried out until the revocation remains unaffected by the revocation.

### Right to Object to Data Collection in Special Cases and to Direct Marketing (Art. 21 GDPR)

IF DATA PROCESSING IS BASED ON ART. 6 PARA. 1 LIT. E OR F GDPR, YOU HAVE THE RIGHT AT ANY TIME TO OBJECT TO THE PROCESSING OF YOUR PERSONAL DATA FOR REASONS ARISING FROM YOUR PARTICULAR SITUATION; THIS ALSO APPLIES TO PROFILING BASED ON THESE PROVISIONS. THE RESPECTIVE LEGAL BASIS ON WHICH PROCESSING IS BASED CAN BE FOUND IN THIS PRIVACY POLICY. IF YOU OBJECT, WE WILL NO LONGER PROCESS YOUR AFFECTED PERSONAL DATA UNLESS WE CAN DEMONSTRATE COMPELLING LEGITIMATE GROUNDS FOR PROCESSING THAT OVERRIDE YOUR INTERESTS, RIGHTS, AND FREEDOMS, OR THE PROCESSING SERVES THE ASSERTION, EXERCISE, OR DEFENSE OF LEGAL CLAIMS (OBJECTION UNDER ART. 21 PARA. 1 GDPR).

IF YOUR PERSONAL DATA IS PROCESSED FOR DIRECT MARKETING PURPOSES, YOU HAVE THE RIGHT TO OBJECT AT ANY TIME TO THE PROCESSING OF PERSONAL DATA CONCERNING YOU FOR THE PURPOSE OF SUCH MARKETING; THIS ALSO APPLIES TO PROFILING INSOFAR AS IT IS RELATED TO SUCH DIRECT MARKETING. IF YOU OBJECT, YOUR PERSONAL DATA WILL SUBSEQUENTLY NO LONGER BE USED FOR THE PURPOSE OF DIRECT MARKETING (OBJECTION UNDER ART. 21 PARA. 2 GDPR).

### Right to Lodge a Complaint with the Competent Supervisory Authority

In the event of violations of the GDPR, data subjects have the right to lodge a complaint with a supervisory authority, in particular in the Member State of their habitual residence, place of work, or place of the alleged infringement. The right to lodge a complaint is without prejudice to other administrative or judicial remedies.

### Right to Data Portability

You have the right to have data that we process automatically on the basis of your consent or in fulfillment of a contract handed over to you or to a third party in a common, machine-readable format. If you request the direct transfer of data to another controller, this will only be done to the extent that it is technically feasible.

### SSL or TLS Encryption

For security reasons and to protect the transmission of confidential content, such as orders or inquiries that you send to us as the site operator, this site uses SSL or TLS encryption. You can recognize an encrypted connection by the fact that the address line of the browser changes from "http://" to "https://" and by the lock symbol in your browser line.

When SSL or TLS encryption is activated, the data you transmit to us cannot be read by third parties.

### Information, Deletion, and Correction

Within the scope of the applicable statutory provisions, you have the right at any time to free information about your stored personal data, its origin and recipients, and the purpose of data processing and, if applicable, a right to correction or deletion of this data. You can contact us at any time regarding this and other questions about personal data.

### Right to Restriction of Processing

You have the right to request restriction of the processing of your personal data. You can contact us at any time for this purpose. The right to restriction of processing exists in the following cases:

If you dispute the accuracy of your personal data stored by us, we usually need time to verify this. For the duration of the verification, you have the right to request restriction of the processing of your personal data.

If the processing of your personal data was/is unlawful, you can request restriction of data processing instead of deletion.

If we no longer need your personal data, but you need it for the exercise, defense, or assertion of legal claims, you have the right to request restriction of the processing of your personal data instead of deletion.

If you have lodged an objection pursuant to Art. 21 para. 1 GDPR, a balance must be struck between your interests and ours. As long as it has not yet been determined whose interests prevail, you have the right to request restriction of the processing of your personal data.

If you have restricted the processing of your personal data, this data may – apart from being stored – only be processed with your consent or for the assertion, exercise, or defense of legal claims or for the protection of the rights of another natural or legal person or for reasons of important public interest of the European Union or a Member State.

Source: [https://www.e-recht24.de/muster-datenschutzerklaerung.html](https://www.e-recht24.de/muster-datenschutzerklaerung.html)
