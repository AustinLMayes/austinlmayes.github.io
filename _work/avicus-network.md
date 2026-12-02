---
title: Building the services behind Avicus Network
short: Avicus Network
description: Services that ran game servers across dedicated machines for Avicus, a Minecraft network with 579K unique players, plus its GraphQL API and client tools.
where: Avicus Network LLC · Software Developer
period: Dec 2015 – Dec 2017
started: "2015"
rank: 24
kind: backend
stats:
  - {value: "579K", label: "unique players"}
  - {value: "8M", label: "unique logins"}
  - {value: "105M", label: "player-to-player encounters"}
  - {value: "2x", label: "faster deploys"}
group: earlier
order: 4
stack: [Java, Ruby on Rails, GraphQL, MySQL, Ruby, Linux]
links:
  - label: quest, the MySQL library
    url: https://github.com/Avicus/quest
  - label: graphql_java_gen, the client generator
    url: https://github.com/Avicus/graphql_java_gen
---

## The problem

Avicus was a Minecraft network running game servers across several dedicated machines. It needed services to start, stop and coordinate those servers, an API that the team and outside developers could build on, and deploys that didn't eat half a day.

## What I built

- Frontend and backend services that orchestrated game servers across multiple dedicated servers
- A custom GraphQL API on Ruby on Rails, used inside the team and by developers outside it
- Our fork of Shopify's GraphQL Java code generator, which turns the API's schema into a type-safe Java client. I moved mutations into their own package, added Javadoc from schema descriptions, and made it always select the `_id` field our data used
- Additions to quest, a small ActiveRecord-style MySQL library: `LIKE` and not-equal operators, a `long` type, and fixes for iterators and empty result lists
- Deploy automation that cut deploy time in half
- Along the way, I managed a rotating team of part-time developers

{% include flow.html steps="Rails API::GraphQL schema|Introspection::schema as JSON|graphql_java_gen::ERB templates|Java client::query builders + responses|Plugins::typed API calls" caption="How the game servers got a typed client for the API." %}

## Using the generated client

<p class="meta">A sketch of the idea, not the production code.</p>

```text
# generate
schema = GraphQLSchema.new(introspection_json)
GraphQLJavaGen.new(schema, package_name: "net.avicus.api", custom_scalars: ...).save(path)

// use it from a plugin
query = Schema.query(q -> q.user(id, u -> u.username().rank(r -> r.name())))
response = QueryResponse.fromJson(api.post(query.toString()))
if response.getErrors().isEmpty(): show(response.getData().getUser())
```

## The scale

Over its life the network saw 579K unique players, 8M unique logins and 105M unique player-to-player encounters.
