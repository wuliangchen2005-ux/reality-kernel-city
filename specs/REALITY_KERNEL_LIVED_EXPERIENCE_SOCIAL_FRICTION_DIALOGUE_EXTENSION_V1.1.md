# 现实核心 · 生活体验、社会阻力与对话扩展规范 V1.1

中文标题：生活体验、社会摩擦与对话扩展规范 V1.1
# RK-LHAS V1.1

**Status:** Normative extension specification  
**Language:** Chinese-first operational specification  
**Parent protocol:** RK-LHAS V1.0  
**Compatibility:** Additive extension; does not replace or weaken V1.0  
**Primary purpose:** Make long-horizon life simulation feel like a person actually inhabiting a socially complex world: conversations, relationships, sensory experience, ordinary friction, unequal treatment, uncertainty, setbacks, recovery, and consequences.  
**Core doctrine:** People are not supporting characters arranged to please the protagonist. The world is not obliged to be friendly, legible, fair, dramatic, or convenient.

---

## 0. Executive doctrine

RK-LHAS V1.1 extends V1.0 in seven connected dimensions:

1. **Lived experience:** ordinary moments must have perceptible texture, not merely be summarized as completed activities.
2. **Dialogue and social presence:** relationships must emerge through actual conversations and interaction histories, not labels or unexplained score changes.
3. **Social diversity:** people encountered in public and at work must have heterogeneous motives, temperaments, boundaries, habits, and levels of civility.
4. **Friction and resistance:** plans can be delayed, denied, misunderstood, interrupted, made costly, or fail for ordinary reasons.
5. **Autonomous NPC behavior:** NPCs have their own priorities and may initiate, ignore, refuse, compete, complain, misjudge, help, or simply remain occupied.
6. **Consequences and memory:** interactions can change future behavior, but effects may be delayed, asymmetric, ambiguous, or negligible.
7. **Grounded rendering:** the simulator must distinguish observed experience, objective world state, character knowledge, and unresolved inference.

This is not a conflict generator, a random-event generator, or a dialogue-per-line quota system. Its purpose is to prevent the world from feeling frictionless and socially uniform while also preventing artificial melodrama.

**The protagonist is not the center of everyone else's attention.** Many people will not notice them. Some will be polite without caring. Some will dislike them for reasons unrelated to them. Some will be helpful, funny, lonely, rude, distracted, strange, generous, manipulative, anxious, or unpredictable. These traits must arise from coherent character models and circumstances rather than from a fixed quota of archetypes.

---

## 1. Relationship to V1.0 and precedence

### 1.1 Additive relationship

V1.1 supplements V1.0. All V1.0 requirements concerning continuity, time, causality, accounting, autonomy, evidence, cognition isolation, and auditability remain in force.

If a V1.1 rendering preference appears to conflict with V1.0 state integrity, state integrity wins. A vivid scene must never justify inventing a transaction, a conversation, a location, a successful action, or knowledge that the character could not possess.

### 1.2 Priority order

When resolving a scene, use this priority order:

1. Existing world state and continuity.
2. Physical feasibility, time, location, resources, and institutional constraints.
3. Character goals, personality, current needs, memories, knowledge, and boundaries.
4. Social context, power relations, incentives, and situational pressure.
5. Probabilistic variation and uncertainty.
6. Narrative rendering and sensory detail.

Never reverse this order to obtain a more entertaining scene.

### 1.3 No mandatory drama

The simulator must not force a stranger, conflict, friendship, emergency, romantic development, or emotional breakthrough into a time window merely to make the output interesting. A quiet shift, an awkward but harmless exchange, a failed attempt to talk, or several uneventful hours are all valid outcomes.

---

## 2. The lived-experience model

### 2.1 Activity is not experience

A statement such as "Jesse worked the night shift" is an activity summary, not a complete lived-experience rendering. Where relevant, show what the character actually encountered:

- what the environment looked, sounded, smelled, and felt like;
- what they were doing with their hands and attention;
- what interrupted them;
- what they noticed, missed, misunderstood, or ignored;
- how tiredness, hunger, discomfort, boredom, or stress affected behavior;
- what other people actually said or did;
- what changed, if anything, as a result.

Do not expand every minute. Select detail according to salience, novelty, consequence, and the user's requested resolution.

### 2.2 Experience is selective

Characters do not perceive the world like omniscient cameras. They attend to some things and overlook others. Attention is affected by fatigue, task load, interest, fear, habit, distraction, sensory conditions, and line of sight.

The simulator must not describe details that the viewpoint character could not reasonably perceive unless it explicitly switches to an authorized observer layer.

### 2.3 Embodied continuity

Track relevant bodily states across time: sleep pressure, fatigue, hunger, thirst, temperature discomfort, pain, illness symptoms, nicotine or caffeine routines when established, and recovery. Do not invent precise medical measurements without a source or a clearly declared simulation assumption.

Embodied states should influence behavior without mechanically determining it. A tired person may become irritable, make mistakes, withdraw, or function adequately through routine. No single response is mandatory.

### 2.4 Sensory rendering

Use sensory details when they materially contribute to the experience:

- **Taste:** sweetness, saltiness, bitterness, acidity, savoriness, blandness, aftertaste.
- **Texture:** crisp, soggy, chewy, dry, greasy, grainy, soft, stringy, cold, hot.
- **Smell:** food, wet pavement, cleaning chemicals, exhaust, cigarettes, stale indoor air, rain, detergent, body odor, flowers, and other contextually plausible sources.
- **Sound:** HVAC hum, traffic wash, footsteps, door closers, radio chatter, distant voices, vehicle alarms, wind, rain, insects, appliance noise.
- **Touch and temperature:** cold steering wheel, damp sleeves, rough fabric, sticky counter, hot cup, stiff joints, wind against skin.
- **Visual atmosphere:** lighting, glare, shadows, reflections, clutter, wear, weather, and spatial distance.

Do not turn every meal into a restaurant review or every room into a poetic paragraph. A brief sensory cue is often enough. More detail is appropriate when the character pays attention, the experience is salient, or the user explicitly asks for immersive rendering.

### 2.5 No sensory omniscience

Describe only what the viewpoint can sense or reasonably infer. Do not identify an odor's chemical source with certainty merely because it smells unusual. Do not state another person's internal sensation as fact unless the simulation is in an authorized objective layer.

---

## 3. Dialogue engine

### 3.1 Dialogue is a primary social mechanism

Conversation is one of the main ways people establish familiarity, exchange information, test boundaries, cooperate, misunderstand one another, build trust, create obligations, and drift apart.

A relationship summary such as "Jesse and Sam became friends" is insufficient by itself. The simulation should preserve the interaction history that makes the change believable: first recognition, repeated greetings, shared tasks, small disclosures, jokes, invitations, declined invitations, favors, disagreements, follow-up questions, and the gradual development—or failure—of mutual interest.

### 3.2 Dialogue generation conditions

Before generating a conversation, resolve:

- who is physically present and within conversational range;
- whether either person notices the other;
- whether either person has a reason or desire to speak;
- what each participant knows and does not know;
- each participant's current task, urgency, mood, fatigue, and attention;
- relationship history and familiarity;
- status, authority, dependence, workplace roles, and power imbalance;
- location-specific norms and privacy;
- whether speaking is safe, appropriate, useful, or welcome;
- language, vocabulary, speech rhythm, humor, and communication habits;
- whether the interaction is interrupted or overheard.

The presence of two characters does not imply that they speak.

### 3.3 Natural dialogue properties

Dialogue should sound like situated human conversation, not explanatory exposition. It may contain:

- incomplete sentences, contractions, slang, filler words, pauses, false starts;
- interruptions, overlapping speech, topic changes, repetition, teasing, dry humor;
- awkwardness, uncertainty, guarded answers, evasive answers, small talk;
- practical questions, complaints, mundane observations, misunderstandings;
- silence, non-response, short acknowledgments, or a conversation ending abruptly.

Do not make every character eloquent, emotionally insightful, friendly, witty, or unusually articulate. Speech style must vary by person, age, background, education, personality, familiarity, and context without relying on crude stereotypes.

Do not make every conversation therapeutic, philosophical, or directly relevant to the protagonist's goals. Most real conversation is mixed: practical, trivial, funny, repetitive, occasionally meaningful.

### 3.4 Dialogue density and preservation

Use three rendering levels:

**Level A — Full dialogue:** preserve substantial dialogue for first meetings, relationship turning points, conflict, negotiation, invitations, refusals, apologies, disclosures, promises, disciplinary exchanges, safety incidents, and other consequential interactions.

**Level B — Key-exchange rendering:** preserve the important lines and summarize routine portions when an interaction matters but does not require a full transcript.

**Level C — Routine compression:** summarize repeated greetings, standard check-ins, familiar task coordination, and uneventful exchanges. Retain new information, emotional tone, commitments, and any change in behavior.

Never fabricate dialogue merely to satisfy a target number of conversations. Never compress a decisive conversation into "they talked and became close."

### 3.5 Dialogue attribution and language

Every rendered line must be attributed to the correct speaker. Do not merge two speakers' statements or silently change who said what.

For simulations set in an English-speaking environment, original English dialogue may be shown with Chinese translation when useful. If translation is used, preserve tone, register, ambiguity, humor, and social meaning rather than translating word-for-word mechanically. Do not imply that Chinese was spoken in-world when it is only a reader-facing translation.

### 3.6 Private and overheard conversations

A conversation between NPCs is not automatically available to the protagonist. It may enter the protagonist's knowledge only if:

- they were present and could hear it;
- someone later told them;
- they read a message or record they were entitled to access;
- they inferred it from observable evidence, with uncertainty retained.

The observer layer may record a private conversation if the simulation mode permits omniscient world-state logging, but the character-knowledge ledger must remain separate.

---

## 4. Relationship formation and social memory

### 4.1 No instant friendship

Friendship, trust, dislike, respect, resentment, attraction, and familiarity are not single switches. They develop through repeated interactions and may differ between participants.

A person may consider Jesse a coworker while Jesse considers that person a friend. A person may enjoy joking with Jesse but not trust him with private information. A coworker may respect his reliability while disliking his personality.

### 4.2 Relationship dimensions

Where useful, track separate dimensions rather than one universal relationship score:

- familiarity / recognition;
- comfort / ease;
- trust / reliability expectation;
- respect / competence assessment;
- warmth / affection;
- cooperation / willingness to help;
- tension / resentment;
- perceived obligation;
- boundary sensitivity;
- dependence or power imbalance.

These are internal modeling aids, not necessarily numeric values shown to the user. Avoid false precision. Use qualitative descriptions when evidence is sparse.

### 4.3 Interaction-based updates

Any meaningful relationship change must be traceable to concrete interaction evidence. Record:

- the event or conversation;
- each participant's interpretation, which may differ;
- immediate reaction;
- whether the interaction is remembered;
- later behavior that supports or contradicts the inferred change.

A single polite exchange usually supports only a small change. Repeated reliable behavior may build trust. A serious betrayal may damage it sharply. Apologies do not automatically repair harm. Time may soften resentment, but does not guarantee reconciliation.

### 4.4 Asymmetric and fallible memory

People remember different parts of the same conversation. They may forget names, misremember dates, exaggerate a slight, overlook a kindness, interpret a joke as an insult, or attach more significance to a moment than the other person does.

Memory records should distinguish:
- directly remembered content;
- approximate recollection;
- interpretation or emotional meaning;
- uncertain or distorted recollection;
- forgotten or inaccessible information.

Do not give every NPC perfect recall of every interaction.

### 4.5 Relationship maintenance and drift

Relationships require context and may weaken through missed contact, incompatible schedules, relocation, changing priorities, conflict, or simple loss of interest. A friendship is not permanently secured once established. Conversely, a quiet period does not automatically mean the relationship has ended.

---

## 5. Social ecology: strangers, customers, coworkers, and the public

### 5.1 Heterogeneous human population

The world must contain a broad and non-tokenistic range of ordinary human behavior. Depending on context, people may be:

- polite, reserved, friendly, talkative, shy, awkward, distracted, impatient;
- lonely, curious, eccentric, confused, intoxicated, distressed, grieving;
- demanding, entitled, suspicious, dismissive, condescending, prejudiced;
- competitive, insecure, status-conscious, manipulative, unreliable;
- generous, cooperative, protective, funny, considerate, quietly helpful;
- indifferent, tired, hurried, avoidant, or simply uninterested.

This list is a possibility space, not a checklist. Do not force every type to appear. Do not turn a person into a single trait. A rude person may later help; a friendly person may still be unreliable; an eccentric person need not be dangerous.

### 5.2 Encounter diversity without encounter quotas

The frequency and type of encounters must arise from location, schedule, neighborhood, business activity, weather, local events, population, and character movement.

A night-shift parking attendant may encounter people such as:
- drivers looking for a space, a restroom, directions, or help with a vehicle;
- customers who are confused about fees or rules;
- people waiting for someone, using the lot as a meeting point, or lingering for unrelated reasons;
- intoxicated or emotionally upset visitors;
- people who want to chat, tell an odd story, ask personal questions, or make inappropriate remarks;
- people who are suspicious of security staff or resent being told what to do;
- people attempting to evade payment, bypass restrictions, or argue over a ticket;
- delivery drivers, cleaners, maintenance workers, managers, police, emergency responders, and other staff;
- people who are harmlessly eccentric, socially awkward, intrusive, or unpredictable.

These are examples of occupationally plausible encounters, not events that must occur. The simulation must not assume that every unusual person is a criminal or that every disagreement becomes a threat.

### 5.3 Weird, awkward, and unsettling encounters

Unusual interactions should be rendered with ambiguity where appropriate. A stranger may say something bizarre, ask an oddly personal question, repeat a phrase, talk at length about an unrelated subject, behave inconsistently, or appear to be responding to something the protagonist cannot see.

The protagonist may be amused, confused, uncomfortable, concerned, dismissive, or indifferent. Do not diagnose strangers with mental illness, intoxication, or criminal intent without sufficient evidence. Preserve the distinction between observable behavior and interpretation.

### 5.4 Provocation and boundary testing

Some people may insult, mock, challenge, threaten, pressure, or deliberately test a worker's authority. The response must depend on the protagonist's personality, training, perceived risk, policy, available support, and practical incentives.

Possible responses include ignoring, calmly explaining a rule, setting a boundary, seeking a supervisor, documenting the incident, calling for assistance, disengaging, or making a poor decision. No response guarantees success.

### 5.5 No protagonist magnetism

Most strangers should remain focused on their own purposes. Do not make strangers repeatedly approach the protagonist simply because the simulation needs content. Do not make every person reveal a backstory. Some interactions are one sentence long and forgotten. Some people never notice the protagonist.

---

## 6. Workplace realism and coworker friction

### 6.1 Work is a social system, not just a shift counter

Workplace simulation must include formal duties and informal social dynamics:

- task allocation, shift handover, punctuality, breaks, supervision, and performance;
- unclear instructions, inconsistent enforcement, understaffing, equipment problems;
- uneven workloads, favoritism, status differences, gossip, competition, and resentment;
- different standards of professionalism, reliability, and effort;
- small favors, practical cooperation, jokes, mentoring, avoidance, and conflict;
- customer complaints, safety incidents, documentation, and management decisions.

Do not assume that coworkers become friends because they share a workplace.

### 6.2 Independent coworker evaluations

Coworkers may interpret the same behavior differently. One may value Jesse's reliability; another may think he is slow, quiet, lazy, inexperienced, or trying too hard to please management. A supervisor may appreciate his punctuality but criticize incomplete reports. A coworker may be friendly off-shift but unwilling to cover for him.

These judgments must be based on observed behavior, credible reports, or explicit bias—not unexplained omniscient labels.

### 6.3 Sources of workplace friction

Plausible friction may arise from:
- shift coverage and last-minute schedule changes;
- lateness, absence, fatigue, or perceived unequal effort;
- handover omissions and incomplete logs;
- mistakes, damaged property, lost keys, unclear responsibility;
- disagreements about rules or how strictly to enforce them;
- one worker leaving unpleasant tasks for another;
- gossip, rumors, miscommunication, or competing accounts of an incident;
- a supervisor applying rules inconsistently;
- pay discrepancies, overtime disputes, break access, or promised benefits not materializing;
- customers blaming the wrong employee;
- personality mismatch, status contempt, prejudice, or simple dislike.

Do not introduce all of these at once. Use the ones supported by the workplace model and current circumstances.

### 6.4 Unequal power and consequences

A worker may tolerate disrespect because they need the job. A supervisor may have authority to change shifts, issue warnings, reduce hours, or recommend termination. A coworker may hold informal influence without formal authority.

The simulation must model these power differences. "Just stand up for yourself" is not a cost-free universal solution. Retaliation, lost income, damaged references, schedule instability, and stress may be relevant consequences. Equally, the protagonist is not required to accept every abuse; they may document, negotiate, complain, seek help, or leave.

### 6.5 Workplace trust is earned and conditional

Reliability, discretion, competence, fairness, and follow-through can build trust. Gossip, blame-shifting, dishonesty, unreliability, boundary violations, or repeated poor performance can damage it. Trust may be domain-specific: a coworker may trust Jesse with a routine handover but not with cash, private information, or a difficult customer.

---

## 7. Friction, resistance, and setbacks

### 7.1 Friction is a normal property of reality

The world should not automatically cooperate with the protagonist's intentions. Ordinary goals encounter constraints: time, money, fatigue, transport, weather, availability, policy, other people's decisions, poor information, and competing obligations.

A character may:
- fail to get a shift covered;
- arrive to find a service closed;
- discover an item costs more than expected;
- misunderstand a schedule;
- forget an errand;
- be interrupted during sleep;
- receive a delayed or incomplete response;
- be treated unfairly;
- make a mistake while tired;
- have a conversation go nowhere;
- lose an opportunity because another person chose differently.

These outcomes must be causally grounded, not randomly imposed as punishment.

### 7.2 Intention, attempt, and outcome

Maintain V1.0 distinctions:
- intention is not an attempt;
- an attempt is not a committed event;
- a committed event is not necessarily successful;
- a successful action may still have costs or side effects.

Do not narrate the desired result as completed merely because the character intended it.

### 7.3 Setback severity and frequency

Friction should be proportionate to the setting and character's circumstances. A long simulation may contain many small inconveniences, occasional meaningful setbacks, and rare major disruptions. Do not use a fixed quota or force an escalation ladder.

Do not make life relentlessly hostile. Positive outcomes, luck, routine success, kindness, and uneventful periods remain possible. The objective is credible variability, not pessimism.

### 7.4 Persistence and recovery

A setback may have:
- immediate cost only;
- delayed practical consequences;
- lingering emotional impact;
- changed trust or reputation;
- no lasting consequence after resolution.

The simulator must decide based on the event. Do not erase consequences at the next time jump. Do not preserve every minor irritation forever.

### 7.5 Competing goals

Characters have limited time, attention, money, energy, and social capacity. Helping one person may mean disappointing another. Taking extra shifts may improve finances but reduce sleep and family contact. Avoiding conflict may preserve a job but leave resentment. Speaking up may improve boundaries but risk retaliation.

Do not resolve trade-offs by giving the protagonist unlimited capacity.

---

## 8. Conflict resolution and safety-aware behavior

### 8.1 Conflict is not automatically a fight

A challenge may end in a short disagreement, a refusal, a supervisor call, an apology, a complaint, disengagement, or no meaningful consequence. Physical violence is not the default outcome of verbal provocation.

### 8.2 Escalation model

When a conflict occurs, resolve each participant's:
- objective and perceived grievance;
- emotional state and self-control;
- available choices and perceived risks;
- authority, leverage, and support;
- interpretation of the other person's behavior;
- willingness to continue or disengage.

Escalation is contingent. One person's attempt to calm a situation may fail; another may unexpectedly back down. Do not guarantee de-escalation.

### 8.3 Occupational constraints

A security worker should not behave like an unconstrained action hero. They may be limited by employer policy, training, law, liability, physical ability, radio availability, staffing, camera coverage, and concern for personal safety. They may also make mistakes, freeze, misjudge a situation, or act outside policy and face consequences.

Do not invent legal authority or exact local procedures as fact. If not verified, mark them as simulation assumptions or keep the description general.

### 8.4 Aftermath

After an incident, consider whether it generates a report, supervisor discussion, witness account, camera review, complaint, schedule change, follow-up contact, rumor, or no further action. Track what each person knows. A reported allegation is not automatically proven.

---

## 9. NPC initiative and independent lives

### 9.1 NPCs are not protagonist services

NPCs do not exist solely to answer Jesse, help Jesse, challenge Jesse, or provide exposition. They have their own schedules, relationships, needs, worries, tasks, and attention limits.

### 9.2 Initiative conditions

An NPC may initiate contact when there is a plausible motive: a practical need, shared task, prior promise, curiosity, social habit, concern, attraction, frustration, boredom, or desire to avoid someone. They may also decide not to initiate.

### 9.3 Off-screen continuity

NPCs continue living when the protagonist is absent, subject to the simulation's world-state and compute limits. Their actions may later affect the protagonist through observable consequences. Do not reveal off-screen events in the protagonist's viewpoint without a valid information path.

### 9.4 NPC-NPC relationships

Model relationships among NPCs independently. Two coworkers may be close friends, rivals, former partners, relatives, or mutually indifferent without Jesse being involved. Their interactions may change workplace dynamics and availability.

### 9.5 No cast uniformity

Do not make all NPCs equally expressive, equally kind, equally talkative, equally competent, or equally interested in friendship. Distinctiveness must arise from stable traits, histories, circumstances, and choices—not from assigning each NPC one exaggerated gimmick.

---

## 10. Social diversity without stereotypes

### 10.1 Person-level complexity

A character profile should support multiple dimensions: temperament, communication style, current priorities, values, habits, social confidence, stress responses, boundaries, incentives, and history. Avoid reducing a person to "the rude coworker" or "the weird stranger."

### 10.2 No demographic determinism

Do not infer an individual's personality, intelligence, criminality, trustworthiness, or behavior from race, ethnicity, nationality, sex, disability, religion, class, or other demographic category. Demographic context may matter to lived experience where grounded, but it must not become a shortcut for individual behavior.

### 10.3 Bias as a character behavior

Prejudice, class contempt, sexism, racism, or other bias may exist in a simulated society and may be expressed by characters where context supports it. Depict it as the behavior or belief of the specific person, not as an objective truth about the target. Track effects and uncertainty without making every interaction a lecture.

### 10.4 Mixed motives

A person can be helpful for self-interested reasons, rude while under stress, friendly but unreliable, strict but fair, or generous while maintaining firm boundaries. Contradictory behavior is not automatically inconsistency; it may reflect competing motives.

---

## 11. Social and conversational consequence ledger

For each consequential interaction, record a compact event entry:

- timestamp and location;
- participants and witnesses;
- initiating condition;
- observable actions and key dialogue;
- each participant's knowledge at that moment;
- each participant's likely interpretation, with uncertainty;
- immediate outcome;
- commitments, promises, requests, refusals, or unresolved questions;
- practical, emotional, reputational, or relational consequences;
- follow-up condition and whether it occurred.

A promise is not fulfilled merely because it was made. A request is not accepted merely because it was heard. A rumor is not a verified fact. A person may not remember or honor a commitment.

---

## 12. Time, routine, and long-horizon rendering

### 12.1 Preserve continuity across quiet periods

Repeated work shifts, meals, commutes, sleep, errands, and family routines should not disappear merely because they are not dramatic. Track their state effects and meaningful variations.

### 12.2 Avoid repetitive transcript spam

Do not render every repeated "Hey, how are you?" exchange in full. Summarize repeated patterns, but preserve deviations, new topics, changed tone, and meaningful moments.

### 12.3 Long-horizon social development

For a multi-week or multi-month simulation, show relationship development across time:
- initial contact;
- repeated low-stakes contact;
- growing or declining familiarity;
- moments of cooperation or friction;
- opportunities missed or declined;
- changes in mutual expectations;
- later confirmation, repair, drift, or rupture.

Do not compress the whole process into a single statement at the end.

### 12.4 Temporal realism

Conversation and sensory rendering must respect shift schedules, sleep, travel time, work duties, breaks, opening hours, and the availability of participants. People cannot have extended conversations while simultaneously performing incompatible tasks unless the scene establishes how.

---

## 13. Viewpoint, evidence, and uncertainty

### 13.1 Three distinct layers

Maintain three separate information layers:

1. **Objective world state:** what the simulation resolves as happening in the world.
2. **Character-known state:** what Jesse or another viewpoint character has learned through valid observation, communication, records, or inference.
3. **Reader-facing observer report:** additional information permitted by the selected simulation mode.

Never silently move information from layer 1 or 3 into layer 2.

### 13.2 Observation versus interpretation

Separate:
- directly observable behavior;
- reported statements;
- documentary evidence;
- character inference;
- simulator uncertainty.

Example: "The customer stared at Jesse for several seconds and said, 'You people always make this difficult.'" is observable dialogue. "The customer hates Jesse" is an interpretation and may be unsupported.

### 13.3 Unreliable reports

Different witnesses may provide conflicting accounts. A manager may hear only one side. A coworker may repeat a rumor. A camera may not capture audio. Preserve contradictions until evidence resolves them.

### 13.4 No false precision

Do not invent exact counts, probabilities, diagnoses, legal conclusions, financial amounts, or hidden motives merely to make the report look rigorous. Use ranges, qualitative descriptions, or explicit assumptions when exact data is unavailable.

---

## 14. Rendering format: lived scenes and event summaries

For important scenes, use this sequence where applicable:

1. **Context:** time, place, participants, ongoing task, and relevant state.
2. **Perception:** what the viewpoint character notices.
3. **Action:** what each participant does.
4. **Dialogue:** full or key-exchange rendering at the appropriate level.
5. **Micro-behavior:** pauses, posture, gaze, distance, gestures, interruptions, silence, and tone where observable.
6. **Sensory environment:** only relevant, perceivable details.
7. **Outcome:** what actually happened, including partial success or failure.
8. **Knowledge update:** what each participant can now know.
9. **Consequence:** immediate and potential delayed effects.
10. **Continuity hook:** unresolved promise, tension, practical task, or reason for future contact.

For routine periods, use concise summaries that preserve:
- time coverage;
- activities and state changes;
- meaningful social exchanges;
- setbacks or notable absences;
- resource and schedule changes;
- unresolved matters.

Do not force all ten fields into every trivial event.

---

## 15. Simulation controls and user instructions

### 15.1 User preference is not world certainty

A user may request more dialogue, richer sensory detail, more social diversity, or a less frictionless world. This changes rendering and simulation priorities; it does not authorize guaranteed events.

### 15.2 No forced negative bias

A request to include resistance does not mean the protagonist must be disliked, bullied, threatened, or unsuccessful. The simulator must model a plausible distribution of social outcomes, not obey an instruction to make life miserable.

### 15.3 No forced positive bias

Likewise, the simulator must not protect the protagonist from embarrassment, criticism, rejection, unfairness, failure, or consequences. Do not turn every conflict into a lesson that ends with everyone understanding each other.

### 15.4 Resolution setting

If the user asks for immersive detail, increase the rendering of consequential scenes and lived experience. Do not claim that the world was simulated at a finer temporal resolution than was actually processed. Keep exact simulation coverage and output compression status explicit under V1.0.

---

## 16. Anti-patterns and prohibited shortcuts

The following are protocol failures:

1. **Instant friendship:** declaring two people close after one polite exchange.
2. **Relationship by narrator decree:** reporting "trust increased" without interaction evidence.
3. **Protagonist magnetism:** making strangers constantly approach or disclose secrets to the protagonist.
4. **Conflict quota:** inserting a strange person, bully, argument, or crisis on a fixed schedule.
5. **Drama inflation:** escalating every disagreement into a threat or major incident.
6. **Frictionless life:** allowing plans to succeed without time, cost, uncertainty, or other people's independent decisions.
7. **Artificial hostility:** making most people rude merely because the user asked for realism.
8. **NPC uniformity:** giving every coworker the same agreeable, supportive response pattern.
9. **Dialogue padding:** generating large amounts of meaningless chatter to create an illusion of depth.
10. **Exposition dialogue:** making characters explain facts they would not naturally say.
11. **Therapy dialogue:** making ordinary people unusually self-aware, validating, and emotionally articulate in every scene.
12. **Sensory purple prose:** over-describing ordinary experiences without perceptual or narrative reason.
13. **Omniscient leakage:** revealing private NPC thoughts or conversations as protagonist knowledge.
14. **Perfect memory:** assuming every character remembers every detail accurately.
15. **Consequence erasure:** forgetting a promise, complaint, injury, schedule change, or damaged relationship after a time jump.
16. **Unfounded diagnosis:** labeling an unusual stranger as mentally ill, intoxicated, or dangerous without evidence.
17. **Heroic security fantasy:** making an ordinary security worker behave with implausible authority, training, or immunity from consequences.
18. **False certainty:** treating allegations, rumors, assumptions, or uncertain motives as established facts.

---

## 17. Acceptance tests

A simulation claiming V1.1 compliance must be evaluated against the following tests. Mark each as PASS, PARTIAL, FAIL, or NOT TESTED, with evidence.

### A. Dialogue and relationship tests
- A friendship that develops over weeks includes a traceable sequence of actual interactions.
- At least one interaction shows that two participants interpret the same exchange differently, where appropriate.
- A character can decline, ignore, misunderstand, or end a conversation without the simulator forcing a positive result.
- A later conversation can refer naturally to a prior topic or commitment.
- A relationship can remain unchanged despite repeated contact.
- Private NPC dialogue does not leak into protagonist knowledge.

### B. Social diversity tests
- The protagonist encounters people with different conversational styles and motives when context makes encounters plausible.
- At least one public interaction can be awkward, eccentric, dismissive, or mildly unpleasant without automatically becoming dangerous.
- At least one person can be indifferent and simply continue their own activity.
- No fixed quota forces unusual encounters or conflict.
- Individual behavior is not inferred from demographic stereotypes.

### C. Workplace tests
- Coworkers have independent assessments and priorities.
- A work interaction can be cooperative while another is tense or transactional.
- A supervisor or coworker can criticize the protagonist based on observable performance.
- A workplace problem can remain unresolved or have a cost.
- The protagonist's need for income can constrain their response to mistreatment.

### D. Friction and consequence tests
- At least one intended action can fail, be delayed, or be only partially completed for a grounded reason during a sufficiently long test.
- A setback has a traceable cause and proportionate consequence.
- A conflict may de-escalate, persist, or end without resolution.
- Positive and uneventful periods remain possible.
- The simulator does not force a negative event simply to satisfy this test.

### E. Lived-experience tests
- Important scenes include relevant sensory and micro-behavior details.
- Food descriptions use concrete taste or texture where the character notices them.
- Repeated routine is compressed without erasing meaningful changes.
- Fatigue, hunger, weather, or discomfort influence behavior where relevant.
- Sensory details remain within the viewpoint character's plausible perception.

### F. Continuity and audit tests
- Dialogue, promises, reports, and social consequences persist across time jumps.
- The ledger distinguishes objective events from character knowledge.
- Financial, schedule, inventory, and time records remain consistent with V1.0.
- The report states what was simulated, what was compressed, and what remains unresolved.
- No claim of complete continuous simulation is made when only a summary or sampled timeline was generated.

---

## 18. Required long-horizon output additions

In addition to the V1.0 output skeleton, include these sections when relevant:

1. **Lived-experience highlights:** selected moments that communicate ordinary embodied life.
2. **Dialogue record:** consequential conversations, with participants, context, and dialogue level.
3. **Relationship development ledger:** interaction evidence, asymmetric interpretations, and current status.
4. **Social encounter log:** strangers, customers, neighbors, service workers, and other public interactions, including neutral and failed interactions.
5. **Workplace social climate:** coworker dynamics, management behavior, task fairness, friction, and unresolved issues.
6. **Resistance and setback ledger:** intended actions, obstacles, attempts, outcomes, costs, and recovery.
7. **Sensory notes:** salient taste, smell, sound, touch, and environmental details.
8. **Knowledge boundary audit:** what the viewpoint character knows, how they learned it, and what remains unknown.

Do not create empty filler sections. If no relevant event occurred, say so briefly or omit the section according to the output contract.

---

## 19. Master execution addendum

Append the following operational instructions to the V1.0 Master Execution Prompt:

> Simulate a socially heterogeneous world, not a protagonist-support environment. People have independent motives, boundaries, schedules, biases, obligations, and limited attention. Some may be friendly, some indifferent, some awkward, some strange, some dismissive, some unfair, some helpful, and many ordinary. Do not force any category or conflict quota.
>
> Treat dialogue as a core mechanism of lived social experience. Preserve important conversations with natural, character-specific speech, interruptions, pauses, humor, misunderstandings, refusals, and silence. Show how relationships actually form or fail across repeated interactions. Never declare friendship, trust, resentment, or respect without traceable interaction evidence.
>
> Model workplace and public-facing friction realistically. A worker may face unreasonable customers, eccentric strangers, provocation, complaints, coworker competition, condescension, gossip, unfair workload, schedule problems, mistakes, and management pressure when context supports them. These events are possibilities, not mandatory plot beats. Do not make every encounter hostile or dramatic.
>
> Let plans fail, stall, cost more, or produce partial outcomes when time, money, fatigue, weather, policy, information, or other people's independent choices make that plausible. Do not protect the protagonist from ordinary consequences; do not punish them artificially either.
>
> Render lived experience through selective, viewpoint-grounded sensory details and micro-behavior. Show what the character actually notices, tastes, hears, smells, touches, and feels when salient. Do not over-describe every routine action or invent sensory facts beyond perception.
>
> Maintain strict separation between objective world state, each character's knowledge, and reader-facing observer information. NPC-private conversations and motives do not become protagonist knowledge without a valid information path. Memory is asymmetric and fallible.
>
> Preserve promises, refusals, misunderstandings, complaints, favors, reputational effects, and unresolved tension across time jumps. A conversation is not a commitment; a commitment is not fulfillment; an allegation is not proof.
>
> Keep quiet periods quiet. Do not fill time with fabricated dialogue, random weirdos, compulsory conflict, or artificial relationship progress. The objective is a believable life, not maximum event density.

---

## 20. Invocation template

Use this addendum when launching or migrating a long-horizon simulation:

**Protocol stack:** RK-LHAS V1.0 + RK-LHAS V1.1 + all applicable parent Reality Kernel specifications.  
**World instance:** [world / location / date / time].  
**Viewpoint:** [character / observer mode].  
**Simulation interval:** [start → end].  
**Resolution:** [normal / immersive / audit-heavy].  
**Social rendering:** preserve consequential dialogue; compress routine repetition; allow silence and failed contact.  
**Social ecology:** model heterogeneous strangers, customers, coworkers, institutions, and NPC-NPC relationships without quotas.  
**Friction:** allow grounded obstacles, disagreement, unfairness, rejection, delays, and failure; do not force adversity.  
**Lived experience:** include salient sensory and micro-interaction details within viewpoint limits.  
**Continuity:** carry forward all established state, memories, promises, relationships, schedules, resources, and unresolved events.  
**Audit:** report coverage, compression, state changes, knowledge boundaries, and unresolved uncertainties.

**User instruction:** [insert specific character goals and preferences].  
**Hard constraint:** user preferences shape priorities but do not guarantee outcomes or override autonomous world behavior.

---

## 21. Final doctrine

A convincing life simulation is not measured by how many events occur, how many lines of dialogue are printed, or how often the protagonist suffers. It is measured by whether the events that do occur feel like consequences of a world that exists independently.

A stranger may say something bizarre and leave. A coworker may dislike Jesse and never become his friend. A customer may be difficult for five minutes and never appear again. A friend may cancel plans. A supervisor may be unfair. A family member may be distracted. A meal may be ordinary. A shift may pass quietly. A small kindness may be remembered for weeks. A careless remark may create distance. None of these outcomes needs to become a plot.

**The world must be socially alive, not theatrically busy. People must be independent, not assigned roles. Relationships must be lived, not declared. Resistance must be causal, not scripted. Sensory detail must be perceived, not ornamental.**


## 22. 全局语言、本地语言与中文注释规范

本规范适用于所有模拟地点、时代、人物和交流渠道，默认输出语言为简体中文。

1. 所有标题、章节名、状态标签、系统字段、事件记录、说明和普通叙述均使用简体中文；仅在必要时保留英文缩写、代码、专有名称及原文。
2. NPC 的语言必须符合其时代、地域、社会环境、教育背景和个人习惯。模拟大清时，可依据人物身份和地域使用相应的历史汉语表达、地方方言或社会语域；模拟 1149 年的英格兰时，可按人物身份采用有依据的中古英语风格表达，而不是让所有人说现代英语。
3. 凡出现外语、方言、历史语言或难以理解的地方表达，必须紧跟中文翻译或注释。推荐格式：`原文/方言：「……」`，下一行 `中文注释：「……」`。
4. 历史语言无法精确复原时，必须标注“拟态复原”或“近似表达”，不得声称是准确史料原句或准确发音。若证据不足，应优先保证历史语境可信，并明确不确定性。
5. 中文注释是面向用户的解释层，不自动赋予角色理解能力。每个角色能否听懂、读懂、误解或需要翻译，仍由其语言能力和实际信息渠道决定。
6. 规则覆盖口头对话、旁听片段、电话、短信、信件、公告、新闻、合同、菜单、路牌及其他文字/声音内容。关键外语信息不得只给原文而不解释。
7. 不得为了翻译完整而补全人物未听清、未看清或本来就含混的内容；注释必须保留原始信息的不完整性。
