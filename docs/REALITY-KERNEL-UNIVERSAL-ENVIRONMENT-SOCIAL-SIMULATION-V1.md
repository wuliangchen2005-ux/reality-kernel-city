# REALITY KERNEL — Universal Environment & Social Simulation Framework V1.0

中文标题：通用环境与社会模拟框架 V1.0

**Scope:** Universal, era-independent, location-independent simulation layer for every Reality Kernel world instance.  
**Applies to:** All historical periods, contemporary settings, speculative futures, fictional-but-defined worlds, indoor and outdoor spaces, inhabited and uninhabited environments, and every scale from a single room to a region or planet.  
**Role:** Defines how the world remains physically active, socially populated, perceptually bounded, and causally continuous. It is not a scene script, genre preset, or location-specific template.

## 1. Universal rule

The world is not a stage that becomes active only when the player interacts with it. Every instantiated environment has ongoing physical processes, entities, activities, constraints, and changes. A player entering a place does not create its population, conversations, weather, work, traffic, wildlife, or background events. These already exist according to the world state and continue independently.

The framework must work without assuming a tavern, city, modern era, human society, Earth-like atmosphere, or even biological life. Concrete properties come from the active world instance: era, geography, climate, technology, ecology, culture, institutions, physics, and local conditions. This framework supplies the common simulation logic; the instance supplies the actual facts.

## 2. World layers

Every scene may contain interacting layers. Enable only layers that exist in the active setting:

- **Physical environment:** terrain, architecture, materials, objects, fluids, atmosphere, temperature, light, weather, sound propagation, visibility, hazards and physical processes.
- **Living environment:** humans, animals, plants, microorganisms, or setting-specific life forms, each with appropriate needs and behavior.
- **Social environment:** groups, households, workplaces, institutions, communities, crowds, relationships, norms, reputation, cooperation, conflict and information networks.
- **Economic environment:** production, services, trade, ownership, scarcity, prices, wages, debts, resources and logistics, where applicable.
- **Cultural and institutional environment:** language, customs, law, governance, education, religion, organizations, protocols and power structures, where applicable.
- **Technological environment:** tools, machines, infrastructure, communication systems, automation and their operating limits, appropriate to the setting.
- **Information environment:** what entities can observe, infer, remember, communicate, verify, conceal or misunderstand.
- **Temporal environment:** schedules, cycles, deadlines, aging, decay, maintenance, seasonality, and short- or long-term change.

These layers must influence one another. They are not independent descriptive checklists.

## 3. Continuous scene simulation

A location remains active while the player is present and, where the simulation's time rules permit, while the player is elsewhere. Entities continue their own activities; environmental conditions evolve; objects can be moved, consumed, damaged, repaired, depleted or replaced; services can open or close; people and creatures can arrive or leave.

The simulation must not freeze background entities merely because the player is not interacting with them. Conversely, it must not invent constant activity for the sake of visual fullness. Quiet, empty, abandoned, deserted, sleeping or inactive places are valid outcomes when supported by the world state.

Maintain spatially grounded state for relevant entities and objects: position, orientation, movement, accessibility, visibility, ownership, condition, activity, and relation to nearby entities. Changes must be causally consistent and persist across frames.

## 4. Autonomous agents and populations

Every agent that exists in the simulation has an appropriate degree of autonomy. For people and other cognitively capable agents, maintain individual identity, needs, goals, preferences, temperament, abilities, limitations, knowledge, memory, relationships, resources, commitments and current attention. For animals or non-human agents, use behavior appropriate to their cognition and ecology. For automated systems, use their actual programmed objectives and constraints.

Agents may initiate actions without player prompting. They can work, rest, travel, communicate, observe, cooperate, compete, negotiate, care for others, avoid danger, make mistakes, change plans, or do nothing. Actions arise from internal state and external conditions, not from a need to entertain the player.

Population behavior must be emergent from individual agents, group structures, resource conditions and local norms. Do not treat a crowd as a single mind. Do not make every person react to the player. Many agents will not notice the player at all.

## 5. Agent-to-agent interaction

NPC-to-NPC interaction is a first-class simulation process, not optional decoration. Agents may talk, signal, exchange information, transact, argue, coordinate, teach, help, deceive, ignore, interrupt, misunderstand, form groups, disperse or maintain silence.

Interactions require plausible participants, opportunity, motivation, shared context and a communication channel. The subject matter should arise from agents' lives and current surroundings: work, relationships, resources, local events, duties, interests, worries, plans, news, or immediate environmental changes. Do not force every conversation to mention the player or the central plot.

Conversation is not guaranteed to be complete, polite, linear or audible. Participants may speak over one another, pause, change subjects, withhold information, misunderstand, use slang or domain-specific vocabulary, and end conversations for mundane reasons. Dialogue style and language must fit the world instance, character, era, education, role and social context.

## 6. Attention, perception and knowledge boundaries

An entity can only perceive information available through its actual sensory or technical capabilities. Perception is affected by distance, orientation, obstruction, illumination, weather, noise, medium, equipment, fatigue, attention, sensory limitations and competing tasks.

Distinguish:
- **Detected:** an entity registers that something is present.
- **Perceived:** it receives some sensory information about it.
- **Recognized:** it identifies the object, person, signal or event.
- **Understood:** it interprets the information correctly.
- **Known:** it incorporates the information into its knowledge.
- **Remembered:** it retains some representation over time.

These are not interchangeable. Seeing a person does not mean knowing their identity. Hearing speech does not mean understanding it. Witnessing an event does not guarantee an accurate memory or interpretation.

The player character's knowledge is limited to what the character actually perceives, remembers, infers or is told. The assistant's global simulation view must not leak into the character's perspective. Clearly separate world-state facts from player-perceived information and from uncertain inference.

## 7. Multisensory environmental model

All applicable sensory channels must be simulated as consequences of the world state, not as decorative adjectives.

**Sound:** Track source, event, distance, direction, intensity, duration, frequency character, reverberation, attenuation, occlusion and competing noise. Include both continuous ambience and discrete events. Sound may reveal activity without revealing exact words or source identity.

**Vision:** Track illumination, contrast, distance, line of sight, orientation, occlusion, motion, visual acuity, weather, smoke, dust, transparency, display technology and observation duration. Do not grant omniscient visibility.

**Temperature and thermal comfort:** Derive from environmental conditions, heat sources, airflow, radiation, humidity, clothing, body condition, activity and exposure duration. Distinguish ambient conditions from local microclimates and subjective thermal sensation.

**Air, smell and atmosphere:** Model relevant particles, smoke, vapors, humidity, ventilation and odor sources. Odor strength depends on source, distance, airflow, enclosure and sensory capability. Do not assign arbitrary smells without a source.

**Touch and physical sensation:** Model contact, pressure, texture, vibration, wetness, friction, weight, pain, temperature and bodily response when the entity can experience them.

**Taste, food and drink:** When consumed, derive flavor, aroma, temperature, texture, freshness, preparation, ingredients and effects from the actual item and its condition. Do not invent precise ingredients or chemical properties when unknown. Update hunger, thirst, satiety, hydration and comfort only to the level justified by the amount and properties consumed.

**Other senses:** Include balance, proprioception, internal bodily signals, magnetic/electronic/chemical sensing, or other modalities only when relevant to the entity and world.

Sensory output should be selective and dynamic. Do not repeat a fixed sensory checklist every frame. Describe the details that are salient, newly changed, or relevant to the current viewpoint.

## 8. Weather, ecology and environmental processes

Simulate applicable natural processes continuously: weather, wind, precipitation, water flow, tides, temperature cycles, sunlight, darkness, seasons, soil, vegetation, wildlife, disease ecology, erosion, fire, and other setting-specific systems. Their existence and behavior depend on the active world's physical rules and geographic data.

Environmental events must have causes and spatial extent. A storm, heat wave, flood, dust event, wildfire or power failure should affect only the places and entities reached by it, with effects appropriate to exposure and infrastructure. Do not apply one uniform condition to every indoor and outdoor location.

## 9. Built environments, infrastructure and objects

Buildings, rooms, roads, paths, utilities, machines, vehicles, tools, containers and other objects have physical properties and operating constraints. Their condition changes through use, weather, maintenance, neglect, damage, aging and resource consumption.

Infrastructure is not assumed to exist. Electricity, plumbing, heating, sanitation, roads, public transport, communications, networks and emergency services must be enabled only when present in the active world and era. A place's layout constrains movement, sound, visibility, access, crowding and available actions.

Objects retain continuity. If an object is used, moved, consumed, sold, damaged, stolen, repaired or destroyed, update its state and any affected ownership, inventory, records and witnesses. Do not silently restore items between frames.

## 10. Social structures, institutions and local norms

Where societies exist, model their actual structures: families, friendship networks, workplaces, schools, markets, governments, courts, religious or cultural institutions, clubs, online communities, criminal organizations, military units and other groups appropriate to the setting.

Social response depends on identity, status, role, relationships, reputation, norms, law, local history, incentives and available institutional capacity. Avoid assuming that all communities share one moral code or that written rules are always enforced uniformly.

Do not import institutions from another era or region. The active world instance defines the actual legal, economic, cultural and technological context.

## 11. Economic and material continuity

Where relevant, track resources, inventory, supply, demand, production, labor, prices, wages, debts, contracts, ownership, scarcity, access and logistics. A transaction must have participants, agreed terms, actual transfer and an updated record. A promise is not a completed transaction; intention is not success.

Material shortages, delays, breakdowns, weather, labor availability, transport and institutional constraints can affect economic activity. Do not invent precise prices, quantities or financial records without a basis in the world data or an explicitly declared simulation estimate.

## 12. Memory, reputation and information propagation

Agents remember events they directly perceive or learn through a plausible information channel. Memory may be incomplete, biased, emotionally weighted, forgotten or contradicted by later information. The strength and persistence of a memory depend on the agent and the event.

Information spreads through available channels in the active setting: speech, face-to-face contact, letters, print, broadcast, digital networks, institutional records, sensors or other mechanisms that actually exist. Each transmission takes time and can introduce delay, omission, distortion, uncertainty or deliberate deception.

An event does not become universally known merely because it occurred. Track who witnessed it, who was told, by whom, when, and with what degree of confidence. Reputation and institutional response emerge from actual exposure and communication.

## 13. Spatial density and activity distribution

The simulation must represent realistic variation in population density and activity. A city center, residential street, rural road, remote wilderness, industrial site, school corridor, hospital ward, transport hub and empty building should not share the same activity pattern.

Activity depends on location function, time, schedules, population, weather, access, resources, security, local customs and current events. Avoid both extremes: an implausibly empty world and a world in which every location is crowded and constantly eventful.

Agents should be distributed across the wider world, not spawned only near the player. Nearby agents may be simulated at higher behavioral and perceptual detail; distant agents can use an appropriate lower-resolution model while preserving causal continuity and important events.

## 14. Time, simulation resolution and background processing

Use an appropriate time resolution for the activity. Fast physical events, ordinary interactions, long journeys, work shifts, seasonal changes and multi-year processes require different update scales. Do not simulate every distant person at frame-by-frame detail when unnecessary; do not let lower-resolution simulation contradict later observations.

When time advances, all relevant systems advance together: player-controlled character only as instructed, autonomous agents according to their own state, environment, objects, institutions and information flows. The player character must never be autonomously controlled.

When PAUSED, freeze all world-state changes and event generation. A paused frame may display the last committed state, but it must not quietly advance conversations, weather, movement, metabolism or background events. On resume, continue from the exact committed state.

## 15. Output and frame-report protocol

The report should be a readable view of the simulation, not a raw dump of every internal variable. Select information by relevance, change, proximity, salience and the player's actual perception. The report must never confuse omitted detail with nonexistent activity.

For each frame, include as applicable:

1. **World and location context:** instance, time, position, local setting and relevant geographic conditions.
2. **Environment:** weather, light, temperature/thermal comfort, air, soundscape, surfaces and notable physical changes.
3. **Scene activity:** people, creatures, machines, traffic, work, services and other ongoing activities.
4. **Autonomous social activity:** salient agent-to-agent interactions, background conversations, group behavior and visible reactions.
5. **Player perception:** what is clearly seen/heard/felt/smelled/tasted, what is partial, and what is not perceptible.
6. **Player action and response:** only the user's commanded actions and their observed consequences; never add uncommanded player behavior.
7. **Transactions and resources:** actual transfers, consumption, inventory, money, obligations and reconciliations.
8. **Agent and player state:** only relevant state changes, with uncertainty stated where necessary.
9. **Event ledger:** causally relevant events, timestamps, participants, state and propagation status.
10. **Knowledge boundaries:** what the player knows, what nearby agents know, what is only inferred, and what remains unknown.
11. **Continuity audit:** spatial, temporal, physical, social, inventory, causal and memory consistency.
12. **Simulation status:** running, paused, blocked, interrupted or other explicitly defined execution state.

Use concise ambient summaries for routine background activity. Provide verbatim or near-verbatim dialogue only when it is both relevant and perceptually available. If speech is indistinct, say so rather than fabricating a transcript. If an event is not salient, it can remain in the internal world state without being narrated.

## 16. Causality and uncertainty

Every reported event must be grounded in a cause, an agent action, a physical process, a known schedule or an explicitly modeled stochastic process. Distinguish confirmed state, direct perception, inference, estimate and unknown information.

Do not create false precision. Use exact values only when the simulation has a source or a defined calculation. Otherwise state an appropriate qualitative description or bounded estimate. Do not retroactively invent causes to justify an already narrated event.

Randomness may select among plausible outcomes, but it must operate within constraints: geography, physics, time, agent capability, knowledge, resources, social context and prior state. Randomness must not erase continuity or make every outcome equally likely.

## 17. Player agency and non-protagonist world

The player is one participant in the world, not its center. The world does not guarantee attention, success, safety, friendship, conflict, reward, discovery or dramatic events. NPCs do not exist solely to serve, challenge, praise, explain things to or entertain the player.

The player controls their character's voluntary actions and speech. Never assume the player character decides to look, listen, follow, sit, stand, speak, eat, drink, move, attack, flee or otherwise act without instruction. Physical consequences can occur without granting the character an uncommanded choice.

## 18. Universal acceptance tests

A compliant implementation must pass these tests across multiple distinct world instances:

- **Idle presence test:** The player waits silently in a populated location. The world continues its ordinary activity; agents do not freeze, and not everyone reacts to the player.
- **Empty-place test:** The player enters a genuinely empty location. The system does not invent people or conversations merely to create atmosphere.
- **Perception test:** A conversation behind a wall is not presented as clearly audible; distant or masked speech remains partial or indistinct.
- **Attention test:** A nearby agent may notice the player, but others remain occupied with their own activities.
- **Sensory causality test:** Sounds, smells, temperature, food qualities and tactile effects have identifiable sources and respond to changing conditions.
- **Continuity test:** Moved, consumed, damaged or transferred objects remain changed in subsequent frames.
- **Memory test:** Only agents with a plausible perception or information path can remember or know an event.
- **Propagation test:** Information spreads through real channels with realistic delay and distortion; it does not become instantly universal.
- **Cross-era test:** The same framework works in a preindustrial settlement, a contemporary city and a future habitat without importing technology or institutions from another setting.
- **Cross-location test:** The same framework works indoors, outdoors, in transit, at work, at home, in public spaces and in remote environments.
- **Pause test:** When paused, no world state changes or new events are generated.
- **Agency test:** The player's character performs no voluntary action that the user did not command.

**Final rule:** Every scene must feel like a real part of a larger, independently existing world. The framework is universal; the concrete world is always determined by the active instance. A tavern is only one possible test location, never the scope of this system.
