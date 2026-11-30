# Does your AI provider keep what I type?

Imagine a buyer asking that before they put a customer’s information into your product. You know which model you use. You can show them the setting that selects it. They’re still waiting for an answer about their data.

Here’s how I’d work through the question with a founder.

**Start with one piece of text.** Say a user pastes a draft email into your product. Which service receives it? Which account does your product use to make the request? Ask the engineer who owns that feature to show you the configuration for the version customers use. A screenshot from a developer’s test account answers a different question.

**Open the agreement for that account.** Look for two things. Can the provider use the text to train a model? Can it keep the text for any period after the request? A promise about training leaves the second question open. If an exception or a different retention period depends on an account setting, check that setting too.

**Look inside your own product.** Does a copy of the draft end up in your application logs or in a service you use to see why a request failed? Your provider’s answer covers only its part of the trip. An engineer who can account for the rest is worth having on the call.

Suppose you’ve checked the configuration and you’re still waiting on the agreement. You can give the buyer an honest answer today. “We’ve confirmed which service receives the draft. We’re checking how long it can keep a copy under our agreement. I’ll send you the relevant term when we’ve verified it.”

That gap is part of why I’m working on CRXO. The product checks what a software team can establish from its configuration and flags questions that still need supporting evidence. Sometimes the most useful thing to hand the person answering a buyer is the one question they still need to ask.

[See CRXO’s worked questionnaire example.](https://crxo.com/)
